import React, { useEffect, useRef, useState } from 'react';
import { Mic, Square, Upload, Play, Trash2, X, Volume2, CheckCircle2, Radio, Sparkles, Download, KeyRound, Flame, RefreshCw } from 'lucide-react';
import {
  addCustomVoiceClip,
  deleteCustomVoiceClip,
  hydrateCustomVoiceClips,
  type CustomVoiceClipMeta
} from '../utils/customVoiceStore';
import {
  getIronicVoiceStyle,
  setIronicVoiceStyle,
  testIronicVoice,
  stopIronicVoice,
  getDrillClipScripts,
  type IronicVoiceStyle
} from '../utils/ironicVoice';
import { sound } from '../utils/sound';

const ELEVENLABS_KEY_STORAGE = 'base35_elevenlabs_api_key_local';
const ELEVENLABS_VOICE_STORAGE = 'base35_elevenlabs_voice_id_local';

interface ElevenLabsVoiceItem {
  voice_id: string;
  name: string;
  category?: string;
}

interface VoiceStudioModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SUGGESTED_SCRIPTS = [
  'Acorda, bisonho! Que papelão foi esse?! Paga trinta agora e acerta a próxima!',
  'Padrão zero! Aqui é quartel, não é parquinho! Se não aguenta, pede pra sair!',
  'Que chute ridículo! Tu quer vestir a farda da PMPE dormindo em pé?! Reage!',
  'Dois erros seguidos?! Para de chutar igual amador e lê o enunciado direito!'
];

export const VoiceStudioModal: React.FC<VoiceStudioModalProps> = ({ isOpen, onClose }) => {
  const [clips, setClips] = useState<(CustomVoiceClipMeta & { objectUrl: string })[]>([]);
  const [activeStyle, setActiveStyle] = useState<IronicVoiceStyle>(() => getIronicVoiceStyle());
  const [isRecording, setIsRecording] = useState(false);
  const [recordSeconds, setRecordSeconds] = useState(0);
  const [clipLabel, setClipLabel] = useState('');
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  // Integração ElevenLabs (IA Expressiva estilo Tenente Brutus: voz grossa, rouca e brava)
  const [studioTab, setStudioTab] = useState<'elevenlabs' | 'gravador'>('elevenlabs');
  const [elevenKey, setElevenKey] = useState<string>(() => {
    try { return localStorage.getItem(ELEVENLABS_KEY_STORAGE) || ''; } catch { return ''; }
  });
  const [elevenVoiceId, setElevenVoiceId] = useState<string>(() => {
    try { return localStorage.getItem(ELEVENLABS_VOICE_STORAGE) || 'pNInz6obpgDQGcFmaJgB'; } catch { return 'pNInz6obpgDQGcFmaJgB'; } // Adam (voz grave padrão ElevenLabs)
  });
  const [elevenVoices, setElevenVoices] = useState<ElevenLabsVoiceItem[]>([]);
  const [isLoadingVoices, setIsLoadingVoices] = useState(false);
  const [intensityPreset, setIntensityPreset] = useState<'brutal' | 'firme' | 'natural'>('brutal');
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);
  const [genProgressText, setGenProgressText] = useState<string>('');

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<BlobPart[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    hydrateCustomVoiceClips().then((list) => setClips([...list]));
    setActiveStyle(getIronicVoiceStyle());
  }, [isOpen]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        try { mediaRecorderRef.current.stop(); } catch {}
      }
    };
  }, []);

  if (!isOpen) return null;

  const handleSelectStyle = (style: IronicVoiceStyle) => {
    if (style === 'real' && clips.length === 0) {
      setStatusMsg('Grave ou envie pelo menos 1 áudio real abaixo para ativar a Voz Real!');
      return;
    }
    setIronicVoiceStyle(style);
    setActiveStyle(style);
    setStatusMsg(null);
    testIronicVoice(undefined, style);
  };

  const startRecording = async () => {
    setStatusMsg(null);
    stopIronicVoice();
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const preferredTypes = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg'];
      const supportedType = preferredTypes.find((t) => MediaRecorder.isTypeSupported(t)) || '';
      const recorder = supportedType ? new MediaRecorder(stream, { mimeType: supportedType }) : new MediaRecorder(stream);

      chunksRef.current = [];
      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) chunksRef.current.push(ev.data);
      };

      recorder.onstop = async () => {
        stream.getTracks().forEach((tr) => tr.stop());
        if (timerRef.current) {
          clearInterval(timerRef.current);
          timerRef.current = null;
        }
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || 'audio/webm' });
        if (blob.size < 800) {
          setStatusMsg('Gravação muito curta. Segure por pelo menos 1 segundo falando firme!');
          return;
        }
        const label = clipLabel.trim() || `Cobrança do Comandante #${clips.length + 1}`;
        const added = await addCustomVoiceClip(label, blob);
        setClips((prev) => [added, ...prev]);
        setClipLabel('');
        setIronicVoiceStyle('real');
        setActiveStyle('real');
        setStatusMsg(`✅ Áudio real "${added.label}" salvo e ATIVADO! Quando o aluno errar, sua voz real vai tocar.`);
        sound.playSuccess();
        const preview = new Audio(added.objectUrl);
        preview.play().catch(() => {});
      };

      mediaRecorderRef.current = recorder;
      recorder.start();
      setIsRecording(true);
      setRecordSeconds(0);
      timerRef.current = setInterval(() => {
        setRecordSeconds((s) => s + 1);
      }, 1000);
    } catch {
      setStatusMsg('Permita o acesso ao microfone no navegador (cadeado ao lado do endereço) para gravar sua voz.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
    setIsRecording(false);
  };

  const handleUploadFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    setStatusMsg(null);
    let count = 0;
    for (const file of files) {
      const cleanName = file.name.replace(/\.[^.]+$/, '').slice(0, 42);
      const added = await addCustomVoiceClip(cleanName, file);
      setClips((prev) => [added, ...prev]);
      count++;
    }
    if (count > 0) {
      setIronicVoiceStyle('real');
      setActiveStyle('real');
      sound.playSuccess();
      setStatusMsg(`✅ ${count} áudio(s) real(is) importado(s) e ATIVADO(S) com sucesso!`);
    }
    e.target.value = '';
  };

  const handleDelete = async (id: string) => {
    sound.playClick();
    await deleteCustomVoiceClip(id);
    const remaining = clips.filter((c) => c.id !== id);
    setClips(remaining);
    if (remaining.length === 0 && activeStyle === 'real') {
      setIronicVoiceStyle('sargento');
      setActiveStyle('sargento');
    }
  };

  // Busca as vozes disponíveis na conta ElevenLabs do Comandante (incluindo vozes clonadas / biblioteca!)
  const handleLoadElevenLabsVoices = async () => {
    const cleanKey = elevenKey.trim();
    if (!cleanKey) {
      setStatusMsg('Cole sua API Key do ElevenLabs primeiro para listar suas vozes.');
      return;
    }
    try { localStorage.setItem(ELEVENLABS_KEY_STORAGE, cleanKey); } catch {}
    setIsLoadingVoices(true);
    setStatusMsg(null);
    try {
      const res = await fetch('https://api.elevenlabs.io/v1/voices', {
        headers: { 'xi-api-key': cleanKey }
      });
      if (!res.ok) {
        setStatusMsg('❌ Chave API ElevenLabs inválida ou sem permissão. Confira em elevenlabs.io → Profile → API Keys.');
        sound.playError();
        return;
      }
      const data = await res.json();
      const list: ElevenLabsVoiceItem[] = Array.isArray(data?.voices)
        ? data.voices.map((v: { voice_id: string; name: string; category?: string }) => ({
            voice_id: v.voice_id,
            name: v.name,
            category: v.category
          }))
        : [];
      setElevenVoices(list);
      if (list.length > 0 && !list.some((v) => v.voice_id === elevenVoiceId)) {
        setElevenVoiceId(list[0].voice_id);
        try { localStorage.setItem(ELEVENLABS_VOICE_STORAGE, list[0].voice_id); } catch {}
      }
      sound.playSuccess();
      setStatusMsg(`✅ ${list.length} voz(es) carregada(s) da sua conta ElevenLabs! Escolha a voz mais grossa/bruta e clique em gerar.`);
    } catch {
      sound.playError();
      setStatusMsg('❌ Falha de conexão ao consultar o ElevenLabs. Verifique sua internet.');
    } finally {
      setIsLoadingVoices(false);
    }
  };

  // Gera falas ultra-realistas via ElevenLabs (modelo eleven_multilingual_v2 — estilo Tenente Brutus!)
  const handleGenerateElevenLabsBatch = async (limitCount: number) => {
    const cleanKey = elevenKey.trim();
    const cleanVoice = elevenVoiceId.trim();
    if (!cleanKey) {
      sound.playError();
      setStatusMsg('Cole sua chave API do ElevenLabs antes de gerar as vozes.');
      return;
    }
    if (!cleanVoice) {
      sound.playError();
      setStatusMsg('Informe ou selecione um Voice ID do ElevenLabs.');
      return;
    }

    try {
      localStorage.setItem(ELEVENLABS_KEY_STORAGE, cleanKey);
      localStorage.setItem(ELEVENLABS_VOICE_STORAGE, cleanVoice);
    } catch {}

    const allScripts = getDrillClipScripts();
    const targets = allScripts.slice(0, Math.min(limitCount, allScripts.length));
    const voiceSettings =
      intensityPreset === 'brutal'
        ? { stability: 0.28, similarity_boost: 0.82, style: 0.88, use_speaker_boost: true }
        : intensityPreset === 'firme'
          ? { stability: 0.42, similarity_boost: 0.8, style: 0.65, use_speaker_boost: true }
          : { stability: 0.55, similarity_boost: 0.78, style: 0.4, use_speaker_boost: true };

    setIsGeneratingAi(true);
    setStatusMsg(null);
    let createdCount = 0;

    try {
      for (let i = 0; i < targets.length; i++) {
        const script = targets[i];
        setGenProgressText(`Gerando fala ${i + 1} de ${targets.length} (${script.id})...`);
        const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(cleanVoice)}`, {
          method: 'POST',
          headers: {
            'xi-api-key': cleanKey,
            'Content-Type': 'application/json',
            Accept: 'audio/mpeg'
          },
          body: JSON.stringify({
            text: script.text.toUpperCase(),
            model_id: 'eleven_multilingual_v2',
            voice_settings: voiceSettings
          })
        });

        if (!res.ok) {
          const errText = await res.text().catch(() => '');
          throw new Error(`Erro ElevenLabs (${res.status}): ${errText.slice(0, 120)}`);
        }

        const blob = await res.blob();
        const added = await addCustomVoiceClip(`[IA Brutus ${script.id}] ${script.text.slice(0, 38)}`, blob);
        setClips((prev) => [added, ...prev]);
        createdCount++;

        // Toca a primeira imediatamente para o Comandante já ouvir a potência da voz!
        if (i === 0) {
          stopIronicVoice();
          const preview = new Audio(added.objectUrl);
          preview.play().catch(() => {});
        }
      }

      if (createdCount > 0) {
        setIronicVoiceStyle('real');
        setActiveStyle('real');
        sound.playLevelUp();
        setStatusMsg(
          `🔥 ${createdCount} fala(s) ultra-realista(s) estilo Tenente Brutus gerada(s) e ATIVADA(S)! Você pode ouvir ou baixar os MP3s na lista abaixo.`
        );
      }
    } catch (err) {
      sound.playError();
      const msg = err instanceof Error ? err.message : 'Erro ao gerar áudio no ElevenLabs.';
      setStatusMsg(`❌ ${msg}`);
    } finally {
      setIsGeneratingAi(false);
      setGenProgressText('');
    }
  };

  const handleDownloadClip = (clip: CustomVoiceClipMeta & { objectUrl: string }) => {
    const a = document.createElement('a');
    a.href = clip.objectUrl;
    const safeName = clip.label.replace(/[^a-zA-Z0-9_-]+/g, '_').slice(0, 40) || clip.id;
    a.download = `${safeName}.mp3`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 99999,
        background: 'rgba(4, 5, 8, 0.94)',
        backdropFilter: 'blur(14px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem'
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '760px',
          maxHeight: '92vh',
          overflowY: 'auto',
          background: 'linear-gradient(180deg, #101218 0%, #07080b 100%)',
          border: '1.5px solid rgba(201, 162, 107, 0.5)',
          borderRadius: '18px',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.92)',
          padding: '1.35rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem'
        }}
      >
        {/* CABEÇALHO */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', borderBottom: '1px solid rgba(201,162,107,0.25)', paddingBottom: '0.8rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
            <div style={{ width: '42px', height: '42px', borderRadius: '11px', background: 'linear-gradient(135deg, #dc2626, #991b1b)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Mic size={22} color="#ffffff" />
            </div>
            <div>
              <h2 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 900, color: '#ffffff' }}>
                ESTÚDIO DE VOZ REAL • BASE 35
              </h2>
              <p style={{ margin: '0.15rem 0 0', fontSize: '0.76rem', color: '#a1a1aa' }}>
                Grave sua própria voz gritando de quartel ou suba áudios reais (MP3 / WhatsApp OGG) — zero voz de computador!
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              stopIronicVoice();
              onClose();
            }}
            style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.16)', color: '#fff', width: '34px', height: '34px', borderRadius: '9px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            <X size={18} />
          </button>
        </div>

        {/* SELETOR DOS 3 MOTORES DE VOZ */}
        <div>
          <div style={{ fontSize: '0.72rem', fontWeight: 900, color: '#c9a26b', textTransform: 'uppercase', marginBottom: '0.45rem' }}>
            Escolha qual voz toca quando o aluno errar:
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.55rem' }}>
            {[
              { id: 'sargento' as const, title: '🎖️ Sargento PT-BR (74 Falas)', sub: '65 broncas sem repetição + 9 reconhecimentos de acerto' },
              { id: 'real' as const, title: '🎙️ Voz Real (Gravada / MP3)', sub: clips.length > 0 ? `${clips.length} áudio(s) real(is) ativo(s)` : 'Grave ou envie abaixo' }
            ].map((opt) => {
              const isSelected = activeStyle === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelectStyle(opt.id)}
                  style={{
                    padding: '0.75rem 0.9rem',
                    borderRadius: '11px',
                    textAlign: 'left',
                    cursor: 'pointer',
                    background: isSelected ? 'linear-gradient(135deg, rgba(201,162,107,0.24), rgba(148,111,64,0.14))' : 'rgba(255,255,255,0.03)',
                    border: isSelected ? '1.5px solid #e2c396' : '1px solid rgba(255,255,255,0.1)',
                    color: '#ffffff'
                  }}
                >
                  <div style={{ fontSize: '0.82rem', fontWeight: 900, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span>{opt.title}</span>
                    {isSelected && <CheckCircle2 size={15} color="#22c55e" />}
                  </div>
                  <div style={{ fontSize: '0.7rem', color: '#a1a1aa', marginTop: '0.15rem' }}>{opt.sub}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* ABAS DO ESTÚDIO: IA ESTILO TENENTE BRUTUS (ELEVENLABS) VS MICROFONE / MP3 */}
        <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setStudioTab('elevenlabs');
            }}
            style={{
              flex: 1,
              minWidth: '220px',
              padding: '0.6rem 0.9rem',
              borderRadius: '10px',
              background: studioTab === 'elevenlabs' ? 'linear-gradient(135deg, rgba(220, 38, 38, 0.28), rgba(201, 162, 107, 0.22))' : 'rgba(255,255,255,0.04)',
              border: studioTab === 'elevenlabs' ? '1.5px solid #ef4444' : '1px solid rgba(255,255,255,0.12)',
              color: '#ffffff',
              fontWeight: 900,
              fontSize: '0.8rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.4rem'
            }}
          >
            <Flame size={15} color="#f87171" />
            <span>🔥 IA Estilo Tenente Brutus (ElevenLabs)</span>
          </button>

          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setStudioTab('gravador');
            }}
            style={{
              flex: 1,
              minWidth: '220px',
              padding: '0.6rem 0.9rem',
              borderRadius: '10px',
              background: studioTab === 'gravador' ? 'linear-gradient(135deg, rgba(201, 162, 107, 0.24), rgba(148, 111, 64, 0.14))' : 'rgba(255,255,255,0.04)',
              border: studioTab === 'gravador' ? '1.5px solid #e2c396' : '1px solid rgba(255,255,255,0.12)',
              color: '#ffffff',
              fontWeight: 900,
              fontSize: '0.8rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.4rem'
            }}
          >
            <Radio size={15} color="#e2c396" />
            <span>🎙️ Gravar Microfone / Subir MP3 WhatsApp</span>
          </button>
        </div>

        {/* ABA 1: GERADOR IA EXPRESSIVA ELEVENLABS (VOZ GROSSA, ROUCA E BRAVA ESTILO TENENTE BRUTUS) */}
        {studioTab === 'elevenlabs' && (
          <div
            style={{
              padding: '1rem',
              borderRadius: '14px',
              background: 'linear-gradient(145deg, rgba(32, 14, 15, 0.92), rgba(14, 15, 20, 0.96))',
              border: '1.5px solid rgba(239, 68, 68, 0.45)',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.86rem', fontWeight: 900, color: '#ffffff' }}>
              <Sparkles size={16} color="#f87171" />
              <span>Gerador de Voz IA Ultra-Realista (Igual ao Tenente Brutus — ElevenLabs v2)</span>
            </div>
            <div style={{ fontSize: '0.75rem', color: '#d4d4d8', lineHeight: 1.48 }}>
              Vozes gratuitas comuns só leem em tom calmo. Para ter voz <strong>grossa, rouca, gritando com raiva e risada irônica igual ao Tenente Brutus</strong>, crie uma conta grátis em <strong>elevenlabs.io</strong> (10.000 créditos grátis/mês), copie sua <strong>API Key</strong>, escolha uma voz grave/militar (ou clone a sua!) e gere os MP3s abaixo em 1 clique!
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.65rem' }}>
              <div>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.72rem', fontWeight: 800, color: '#e2c396', marginBottom: '0.3rem' }}>
                  <KeyRound size={12} /> Chave API ElevenLabs (salva só neste navegador):
                </label>
                <input
                  type="password"
                  value={elevenKey}
                  onChange={(e) => setElevenKey(e.target.value)}
                  placeholder="sk_..."
                  style={{ width: '100%', padding: '0.52rem 0.72rem', borderRadius: '8px', background: '#08090c', border: '1px solid rgba(255,255,255,0.16)', color: '#ffffff', fontSize: '0.82rem', outline: 'none', boxSizing: 'border-box' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 800, color: '#e2c396', marginBottom: '0.3rem' }}>
                  Voice ID (ou clique em Carregar Vozes):
                </label>
                <div style={{ display: 'flex', gap: '0.4rem' }}>
                  {elevenVoices.length > 0 ? (
                    <select
                      value={elevenVoiceId}
                      onChange={(e) => setElevenVoiceId(e.target.value)}
                      style={{ flex: 1, padding: '0.52rem 0.65rem', borderRadius: '8px', background: '#08090c', border: '1px solid rgba(201, 162, 107, 0.45)', color: '#ffffff', fontSize: '0.8rem', outline: 'none' }}
                    >
                      {elevenVoices.map((v) => (
                        <option key={v.voice_id} value={v.voice_id}>
                          {v.name} {v.category ? `(${v.category})` : ''}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type="text"
                      value={elevenVoiceId}
                      onChange={(e) => setElevenVoiceId(e.target.value)}
                      placeholder="Ex: pNInz6obpgDQGcFmaJgB"
                      style={{ flex: 1, padding: '0.52rem 0.72rem', borderRadius: '8px', background: '#08090c', border: '1px solid rgba(255,255,255,0.16)', color: '#ffffff', fontSize: '0.8rem', outline: 'none' }}
                    />
                  )}
                  <button
                    type="button"
                    onClick={handleLoadElevenLabsVoices}
                    disabled={isLoadingVoices}
                    style={{ padding: '0.5rem 0.7rem', borderRadius: '8px', background: 'rgba(201, 162, 107, 0.2)', border: '1px solid rgba(201, 162, 107, 0.45)', color: '#e2c396', fontSize: '0.74rem', fontWeight: 900, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.3rem', whiteSpace: 'nowrap' }}
                  >
                    <RefreshCw size={12} className={isLoadingVoices ? 'animate-spin' : ''} />
                    <span>Vozes</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Seletor de Intensidade / Raiva */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.72rem', color: '#cbd5e1', fontWeight: 800 }}>Tom / Agressividade:</span>
              {([
                { id: 'brutal', label: '🔥 Brutal / Quartel (Igual Brutus)' },
                { id: 'firme', label: '⚡ Firme / Ríspido' },
                { id: 'natural', label: '🎙️ Natural' }
              ] as const).map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setIntensityPreset(p.id)}
                  style={{
                    padding: '0.3rem 0.65rem',
                    borderRadius: '7px',
                    border: intensityPreset === p.id ? '1px solid #ef4444' : '1px solid rgba(255,255,255,0.12)',
                    background: intensityPreset === p.id ? 'rgba(220, 38, 38, 0.3)' : 'rgba(255,255,255,0.04)',
                    color: intensityPreset === p.id ? '#ffffff' : '#9ca3af',
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    cursor: 'pointer'
                  }}
                >
                  {p.label}
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                disabled={isGeneratingAi}
                onClick={() => handleGenerateElevenLabsBatch(1)}
                style={{ padding: '0.62rem 1rem', borderRadius: '10px', background: 'rgba(201, 162, 107, 0.2)', border: '1px solid rgba(201, 162, 107, 0.5)', color: '#e2c396', fontWeight: 900, fontSize: '0.8rem', cursor: isGeneratingAi ? 'wait' : 'pointer' }}
              >
                🔊 Testar 1 Fala Agora
              </button>
              <button
                type="button"
                disabled={isGeneratingAi}
                onClick={() => handleGenerateElevenLabsBatch(10)}
                style={{ padding: '0.62rem 1.05rem', borderRadius: '10px', background: 'linear-gradient(135deg, #ef4444, #b91c1c)', border: '1px solid #f87171', color: '#ffffff', fontWeight: 900, fontSize: '0.8rem', cursor: isGeneratingAi ? 'wait' : 'pointer' }}
              >
                ⚡ Gerar 10 Falas Ultra-Realistas
              </button>
              <button
                type="button"
                disabled={isGeneratingAi}
                onClick={() => handleGenerateElevenLabsBatch(65)}
                style={{ padding: '0.62rem 1.05rem', borderRadius: '10px', background: 'linear-gradient(135deg, #c9a26b, #8a6539)', border: 'none', color: '#07080a', fontWeight: 900, fontSize: '0.8rem', cursor: isGeneratingAi ? 'wait' : 'pointer' }}
              >
                🏆 Gerar Pacote Completo (65 Falas)
              </button>
            </div>

            {isGeneratingAi && genProgressText && (
              <div style={{ fontSize: '0.78rem', color: '#fde047', fontWeight: 800 }}>
                ⏳ {genProgressText}
              </div>
            )}
          </div>
        )}

        {/* ABA 2: GRAVADOR DE MICROFONE + UPLOAD MP3 / WHATSAPP */}
        {studioTab === 'gravador' && (
        <div
          style={{
            padding: '1rem',
            borderRadius: '14px',
            background: 'rgba(20, 22, 28, 0.9)',
            border: isRecording ? '1.5px solid #ef4444' : '1px solid rgba(201,162,107,0.35)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem'
          }}
        >
          <div style={{ fontSize: '0.82rem', fontWeight: 900, color: '#ffffff', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <Radio size={16} color={isRecording ? '#ef4444' : '#e2c396'} />
            <span>Gravar Direto pelo Microfone ou Enviar Áudio Pronto (MP3 / OGG WhatsApp / WAV)</span>
          </div>

          <input
            type="text"
            value={clipLabel}
            onChange={(e) => setClipLabel(e.target.value)}
            placeholder="Nome/frase curta opcional (ex: Acorda bisonho paga 30!)"
            style={{
              width: '100%',
              padding: '0.5rem 0.75rem',
              borderRadius: '8px',
              background: '#08090c',
              border: '1px solid rgba(255,255,255,0.14)',
              color: '#ffffff',
              fontSize: '0.82rem',
              outline: 'none',
              boxSizing: 'border-box'
            }}
          />

          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
            {!isRecording ? (
              <button
                type="button"
                onClick={startRecording}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  padding: '0.68rem 1.2rem',
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, #dc2626, #991b1b)',
                  border: '1px solid #ef4444',
                  color: '#ffffff',
                  fontWeight: 900,
                  fontSize: '0.84rem',
                  cursor: 'pointer'
                }}
              >
                <Mic size={16} />
                <span>🔴 Gravar Minha Voz Agora</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={stopRecording}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  padding: '0.68rem 1.2rem',
                  borderRadius: '10px',
                  background: '#ef4444',
                  border: '1px solid #fca5a5',
                  color: '#ffffff',
                  fontWeight: 900,
                  fontSize: '0.84rem',
                  cursor: 'pointer'
                }}
              >
                <Square size={15} fill="#ffffff" />
                <span>⏹️ Parar & Salvar ({recordSeconds}s)</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.68rem 1.1rem',
                borderRadius: '10px',
                background: 'rgba(201, 162, 107, 0.16)',
                border: '1px solid rgba(201, 162, 107, 0.45)',
                color: '#e2c396',
                fontWeight: 800,
                fontSize: '0.82rem',
                cursor: 'pointer'
              }}
            >
              <Upload size={16} />
              <span>Enviar MP3 / Áudio WhatsApp</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="audio/*"
              multiple
              onChange={handleUploadFiles}
              style={{ display: 'none' }}
            />
          </div>

          <div style={{ fontSize: '0.72rem', color: '#9ca3af' }}>
            <strong>Sugestões de frases curtas (2 a 4s) para gravar com firmeza:</strong>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.18rem', marginTop: '0.25rem' }}>
              {SUGGESTED_SCRIPTS.map((s, i) => (
                <span key={i}>• "{s}"</span>
              ))}
            </div>
          </div>
        </div>
        )}

        {statusMsg && (
          <div style={{ padding: '0.65rem 0.9rem', borderRadius: '10px', background: 'rgba(201,162,107,0.14)', border: '1px solid rgba(201,162,107,0.45)', color: '#f3d9b1', fontSize: '0.8rem', fontWeight: 700 }}>
            {statusMsg}
          </div>
        )}

        {/* LISTA DE ÁUDIOS REAIS SALVOS */}
        <div>
          <div style={{ fontSize: '0.74rem', fontWeight: 900, color: '#e2c396', textTransform: 'uppercase', marginBottom: '0.45rem' }}>
            Meus Áudios Reais Salvos ({clips.length})
          </div>
          {clips.length === 0 ? (
            <div style={{ fontSize: '0.78rem', color: '#9ca3af', padding: '0.75rem', borderRadius: '10px', background: 'rgba(255,255,255,0.03)', border: '1px dashed rgba(255,255,255,0.14)' }}>
              Nenhum áudio real gravado ainda. Clique em <strong>🔴 Gravar Minha Voz Agora</strong> ou envie áudios MP3/OGG prontos acima!
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
              {clips.map((c) => (
                <div
                  key={c.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.6rem',
                    padding: '0.6rem 0.85rem',
                    borderRadius: '10px',
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(201,162,107,0.28)'
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#ffffff' }}>{c.label}</div>
                    <div style={{ fontSize: '0.68rem', color: '#9ca3af' }}>
                      Salvo em {c.createdAt} • {(c.sizeBytes / 1024).toFixed(1)} KB
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.4rem' }}>
                    <button
                      type="button"
                      onClick={() => {
                        stopIronicVoice();
                        const a = new Audio(c.objectUrl);
                        a.play().catch(() => {});
                      }}
                      style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', padding: '0.35rem 0.65rem', borderRadius: '7px', background: 'rgba(201,162,107,0.2)', border: '1px solid rgba(201,162,107,0.45)', color: '#e2c396', fontSize: '0.72rem', fontWeight: 800, cursor: 'pointer' }}
                    >
                      <Play size={13} />
                      <span>Ouvir</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownloadClip(c)}
                      style={{ display: 'flex', alignItems: 'center', padding: '0.35rem 0.5rem', borderRadius: '7px', background: 'rgba(56, 189, 248, 0.16)', border: '1px solid rgba(56, 189, 248, 0.4)', color: '#7dd3fc', cursor: 'pointer' }}
                      title="Baixar MP3 deste áudio"
                    >
                      <Download size={13} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(c.id)}
                      style={{ display: 'flex', alignItems: 'center', padding: '0.35rem 0.5rem', borderRadius: '7px', background: 'rgba(220,38,38,0.16)', border: '1px solid rgba(239,68,68,0.4)', color: '#fca5a5', cursor: 'pointer' }}
                      title="Excluir áudio"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* RODAPÉ TESTE RÁPIDO */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '0.65rem', borderTop: '1px solid rgba(255,255,255,0.1)', flexWrap: 'wrap', gap: '0.5rem' }}>
          <button
            type="button"
            onClick={() => testIronicVoice(undefined, activeStyle)}
            style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', padding: '0.55rem 1rem', borderRadius: '9px', background: 'linear-gradient(135deg, #d7b27c, #946f40)', color: '#07080a', border: 'none', fontWeight: 900, fontSize: '0.82rem', cursor: 'pointer' }}
          >
            <Volume2 size={16} />
            <span>Testar Voz Ativa Agora</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            style={{ padding: '0.55rem 1rem', borderRadius: '9px', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.16)', color: '#ffffff', fontWeight: 800, fontSize: '0.8rem', cursor: 'pointer' }}
          >
            Concluir
          </button>
        </div>
      </div>
    </div>
  );
};
