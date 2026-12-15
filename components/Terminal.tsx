"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Terminal as TerminalIcon } from "lucide-react";
import { useLanguage, type Language } from "@/context/LanguageContext";

type FSNode = string | { [key: string]: FSNode };

// --- 1. DEFINIÇÃO DO SISTEMA DE ARQUIVOS (BILÍNGUE PT / EN) ---
const FILE_SYSTEM_BY_LANG: Record<Language, { [key: string]: FSNode }> = {
  pt: {
    root: {
      home: {
        visitor: {
          "welcome.txt":
            "Bem-vindo ao LC_TERMINAL v1.0. Use 'help' para ver os comandos (ou 'lang en' para inglês).",
          "about.md":
            "Sou Leonardo Borges Cantelle. Estudante de Ciência da Computação (FEMA), Técnico em Desenvolvimento de Sistemas (SENAI - 1.200h) e Estagiário de TI na UNESP.",
          projects: {
            "jarvis_log.txt":
              "LOG #001: Reconhecimento de voz ativado. Integração com ESP32-S3 e automação residencial.",
            "hackpad_4x4.txt":
              "Macropad mecânico 4x4 customizado (Seeed XIAO RP2040, KiCad PCB, Fusion 360, KMK Python): https://github.com/Leonardo027/Hackpad_Hack_Club",
            "portfolio_v1.backup": "Backup do código antigo em HTML puro.",
          },
          skills: {
            "backend.txt": "Node.js, Express.js, Java, Python, C/C++, SQL/MySQL, APIs REST.",
            "frontend.txt": "React.js, Next.js, TypeScript, JavaScript (ES6+), Tailwind CSS, HTML5/CSS3.",
            "hardware.txt": "RP2040, ESP32, Arduino (C++), KiCad, Fusion 360, KMK Firmware, Soldagem.",
          },
          secrets: {
            "password_hint.txt":
              "A senha do sudo é o nome da melhor escola técnica...",
          },
        },
      },
      etc: {
        "config.json": "{ theme: 'neon', version: '1.1.0', locale: 'pt-BR', status: 'stable' }",
        hosts: "127.0.0.1 localhost",
      },
      bin: {
        sudo: "Binary file",
        npm: "Binary file",
        lang: "Binary file",
      },
    },
  },
  en: {
    root: {
      home: {
        visitor: {
          "welcome.txt":
            "Welcome to LC_TERMINAL v1.0. Type 'help' to see available commands (or 'lang pt' for Portuguese).",
          "about.md":
            "I'm Leonardo Borges Cantelle. Computer Science student (FEMA), Systems Development Technician (SENAI - 1,200h), and IT Intern at UNESP.",
          projects: {
            "jarvis_log.txt":
              "LOG #001: Voice recognition active. Integrated with ESP32-S3 and room automation.",
            "hackpad_4x4.txt":
              "Custom 4x4 mechanical macropad (Seeed XIAO RP2040, KiCad PCB, Fusion 360, KMK Python): https://github.com/Leonardo027/Hackpad_Hack_Club",
            "portfolio_v1.backup": "Legacy pure-HTML portfolio backup.",
          },
          skills: {
            "backend.txt": "Node.js, Express.js, Java, Python, C/C++, SQL/MySQL, REST APIs.",
            "frontend.txt": "React.js, Next.js, TypeScript, JavaScript (ES6+), Tailwind CSS, HTML5/CSS3.",
            "hardware.txt": "RP2040, ESP32, Arduino (C++), KiCad, Fusion 360, KMK Firmware, Soldering.",
          },
          secrets: {
            "password_hint.txt":
              "The sudo password is the name of Brazil's top technical school...",
          },
        },
      },
      etc: {
        "config.json": "{ theme: 'neon', version: '1.1.0', locale: 'en-US', status: 'stable' }",
        hosts: "127.0.0.1 localhost",
      },
      bin: {
        sudo: "Binary file",
        npm: "Binary file",
        lang: "Binary file",
      },
    },
  },
};

const terminalText = {
  pt: {
    welcome: "Bem-vindo ao LC_TERMINAL. Digite 'help' para começar (ou 'lang en' para inglês).",
    helpHeader: "Comandos disponíveis:",
    cmdLs: "Listar conteúdo do diretório",
    cmdCd: "Mudar de diretório",
    cmdCat: "Ler conteúdo de um arquivo",
    cmdLang: "Trocar idioma do site (pt | en)",
    cmdClear: "Limpar tela do terminal",
    cmdWeather: "Consultar clima em tempo real",
    cmdSudo: "Executar como root",
    cmdWhoami: "Exibir usuário atual",
    sudoPrompt: "Digite a senha de root:",
    sudoGranted: "ACESSO CONCEDIDO. Privilégios de root ativos (simulado).",
    sudoSecret: "Projeto Secreto Desbloqueado: https://github.com/Leonardo027/Hackpad_Hack_Club",
    sudoFailed: "Falha na autenticação. Incidente registrado.",
    lsErr: "Erro: Não é possível listar o conteúdo de um arquivo.",
    cdErr: (t: string) => `cd: ${t}: Diretório não encontrado`,
    catUsage: "Uso: cat <arquivo>",
    catIsDir: (t: string) => `cat: ${t}: É um diretório`,
    catNotFound: (t: string) => `cat: ${t}: Arquivo não encontrado`,
    langUsage: "Uso: lang <pt|en> (idioma atual: pt)",
    langSwitched: (next: Language) =>
      next === "en"
        ? "Language switched to English (en-US)."
        : "Idioma alterado para Português (pt-BR).",
    weatherLoading: "Contatando satélites meteorológicos...",
    weatherFail: "Falha na conexão: Satélite offline.",
    notFound: (c: string) => `Comando não encontrado: ${c}. Digite 'help' para ajuda.`,
    passwordLabel: "Senha: 🔑",
  },
  en: {
    welcome: "Welcome to LC_TERMINAL. Type 'help' to start (or 'lang pt' for Portuguese).",
    helpHeader: "Available commands:",
    cmdLs: "List directory content",
    cmdCd: "Change directory",
    cmdCat: "Read file content",
    cmdLang: "Switch site language (pt | en)",
    cmdClear: "Clear terminal screen",
    cmdWeather: "Check real-time weather",
    cmdSudo: "Execute as root",
    cmdWhoami: "Display current user",
    sudoPrompt: "Enter password for root:",
    sudoGranted: "ACCESS GRANTED. Root privileges active (simulated).",
    sudoSecret: "Secret Project Unlocked: https://github.com/Leonardo027/Hackpad_Hack_Club",
    sudoFailed: "Authentication failed. Incident reported.",
    lsErr: "Error: Cannot list content of a file.",
    cdErr: (t: string) => `cd: ${t}: No such directory`,
    catUsage: "Usage: cat <filename>",
    catIsDir: (t: string) => `cat: ${t}: Is a directory`,
    catNotFound: (t: string) => `cat: ${t}: No such file`,
    langUsage: "Usage: lang <pt|en> (current language: en)",
    langSwitched: (next: Language) =>
      next === "en"
        ? "Language switched to English (en-US)."
        : "Idioma alterado para Português (pt-BR).",
    weatherLoading: "Contacting meteorological satellites...",
    weatherFail: "Connection failed: Satellite offline.",
    notFound: (c: string) => `Command not found: ${c}. Type 'help' for assistance.`,
    passwordLabel: "Password: 🔑",
  },
};

type CommandType = "input" | "output" | "error" | "success";

interface HistoryItem {
  type: CommandType;
  content: React.ReactNode;
  path?: string;
}

export default function Terminal() {
  const { lang, setLang } = useLanguage();
  const t = terminalText[lang];

  // --- 2. ESTADOS DO SISTEMA ---
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<HistoryItem[]>([
    { type: "output", content: "LC_KERNEL INITIALIZED..." },
    { type: "output", content: "Mounting file system... OK" },
    {
      type: "success",
      content: terminalText.en.welcome,
    },
  ]);

  // Atualiza mensagem de boas-vindas inicial quando idioma muda e nenhum comando foi digitado ainda
  useEffect(() => {
    setHistory((prev) => {
      if (prev.length === 3 && prev[0].content === "LC_KERNEL INITIALIZED...") {
        return [
          prev[0],
          prev[1],
          { type: "success", content: terminalText[lang].welcome },
        ];
      }
      return prev;
    });
  }, [lang]);

  // O usuário começa em: /root/home/visitor
  const [currentPath, setCurrentPath] = useState<string[]>([
    "root",
    "home",
    "visitor",
  ]);
  const [isSudoMode, setIsSudoMode] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // --- 3. EFEITOS (SCROLL E FOCUS) ---
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const handleFocus = () => inputRef.current?.focus();

  // --- 4. FUNÇÕES DO SISTEMA DE ARQUIVOS ---
  const getCurrentDir = (): FSNode | null => {
    let current: FSNode = FILE_SYSTEM_BY_LANG[lang];
    for (const folder of currentPath) {
      if (current && typeof current === "object" && folder in current) {
        current = current[folder];
      } else {
        return null;
      }
    }
    return current;
  };

  const getDisplayPath = () => {
    const fullPath = "/" + currentPath.join("/");
    return fullPath.replace("/root/home/visitor", "~");
  };

  // --- FUNÇÃO DE SOM ---
  const playTypingSound = () => {
    const audio = new Audio(
      "https://codeskulptor-demos.commondatastorage.googleapis.com/pang/pop.mp3",
    );
    audio.volume = 0.15;
    audio.play().catch(() => {});
  };

  // --- 5. NÚCLEO DE PROCESSAMENTO DE COMANDOS ---
  const handleCommand = async (cmd: string) => {
    if (!cmd.trim()) return;

    const newHistory = [
      ...history,
      { type: "input" as CommandType, content: cmd, path: getDisplayPath() },
    ];

    // -- LÓGICA DO SUDO (MODO SENHA) --
    if (isSudoMode) {
      if (cmd === "senai" || cmd === "SENAI" || cmd === "admin") {
        newHistory.push({ type: "success", content: t.sudoGranted });
        newHistory.push({ type: "output", content: t.sudoSecret });
      } else {
        newHistory.push({ type: "error", content: t.sudoFailed });
      }
      setHistory(newHistory);
      setIsSudoMode(false);
      return;
    }

    const args = cmd.trim().split(/\s+/);
    const command = args[0].toLowerCase();
    const target = args[1];

    switch (command) {
      case "help":
        newHistory.push({
          type: "output",
          content: (
            <div className="grid grid-cols-1 gap-1 text-sm">
              <span className="text-gray-400">{t.helpHeader}</span>
              <div className="grid grid-cols-[120px_1fr] gap-2">
                <span className="text-neon">ls</span> <span>{t.cmdLs}</span>
                <span className="text-neon">cd [dir]</span> <span>{t.cmdCd}</span>
                <span className="text-neon">cat [file]</span> <span>{t.cmdCat}</span>
                <span className="text-neon">lang [pt|en]</span> <span>{t.cmdLang}</span>
                <span className="text-neon">clear</span> <span>{t.cmdClear}</span>
                <span className="text-neon">weather</span> <span>{t.cmdWeather}</span>
                <span className="text-neon">sudo</span> <span>{t.cmdSudo}</span>
                <span className="text-neon">whoami</span> <span>{t.cmdWhoami}</span>
              </div>
            </div>
          ),
        });
        break;

      case "lang": {
        const nextLang = target?.toLowerCase();
        if (nextLang === "pt" || nextLang === "en") {
          setLang(nextLang);
          newHistory.push({
            type: "success",
            content: t.langSwitched(nextLang),
          });
        } else {
          newHistory.push({ type: "error", content: t.langUsage });
        }
        break;
      }

      case "clear":
        setHistory([]);
        return;

      case "ls": {
        const dirContent = getCurrentDir();
        if (dirContent && typeof dirContent === "object") {
          const items = Object.keys(dirContent).map((key) => {
            const isDir = typeof dirContent[key] === "object";
            return (
              <span
                key={key}
                className={`mr-4 ${isDir ? "text-blue-400 font-bold" : "text-white"}`}
              >
                {key}
                {isDir ? "/" : ""}
              </span>
            );
          });
          newHistory.push({
            type: "output",
            content: <div className="flex flex-wrap">{items}</div>,
          });
        } else {
          newHistory.push({ type: "error", content: t.lsErr });
        }
        break;
      }

      case "cd": {
        if (!target || target === "~") {
          setCurrentPath(["root", "home", "visitor"]);
        } else if (target === "..") {
          if (currentPath.length > 1) {
            setCurrentPath((prev) => prev.slice(0, -1));
          }
        } else {
          const currentDir = getCurrentDir();
          if (
            currentDir &&
            typeof currentDir === "object" &&
            target in currentDir &&
            typeof currentDir[target] === "object"
          ) {
            setCurrentPath((prev) => [...prev, target]);
          } else {
            newHistory.push({ type: "error", content: t.cdErr(target) });
          }
        }
        break;
      }

      case "cat": {
        if (!target) {
          newHistory.push({ type: "error", content: t.catUsage });
        } else {
          const currentDir = getCurrentDir();
          if (currentDir && typeof currentDir === "object" && target in currentDir) {
            const node = currentDir[target];
            if (typeof node === "string") {
              newHistory.push({ type: "output", content: node });
            } else {
              newHistory.push({ type: "error", content: t.catIsDir(target) });
            }
          } else {
            newHistory.push({ type: "error", content: t.catNotFound(target) });
          }
        }
        break;
      }

      case "whoami":
        newHistory.push({ type: "output", content: "visitor" });
        break;

      case "sudo":
        newHistory.push({ type: "output", content: t.sudoPrompt });
        setIsSudoMode(true);
        setHistory(newHistory);
        return;

      case "weather":
        newHistory.push({ type: "output", content: t.weatherLoading });
        setHistory(newHistory);

        try {
          const res = await fetch("https://wttr.in/Assis?format=%C+%t+%w");
          const data = await res.text();
          setHistory((prev) => [
            ...prev,
            {
              type: "success",
              content: `LOCATION: ASSIS, SP [BRAZIL]\nSTATUS: ${data}`,
            },
          ]);
        } catch {
          setHistory((prev) => [
            ...prev,
            { type: "error", content: t.weatherFail },
          ]);
        }
        return;

      default:
        newHistory.push({ type: "error", content: t.notFound(command) });
    }

    setHistory(newHistory);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleCommand(input);
    setInput("");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="w-full max-w-4xl mx-auto px-4 md:px-0 mb-20 font-mono text-sm md:text-base"
    >
      {/* Janela do Terminal */}
      <div className="rounded-lg overflow-hidden shadow-2xl border border-white/10 bg-[#0c0c0c]">
        {/* Barra de Título */}
        <div className="bg-[#1f1f1f] px-4 py-2 flex items-center justify-between border-b border-white/5">
          <div className="flex items-center gap-2 text-gray-400 text-xs">
            <TerminalIcon size={14} />
            <span>visitor@lc-terminal:{getDisplayPath()}</span>
          </div>
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
          </div>
        </div>

        {/* Área de Conteúdo */}
        <div
          className="h-[400px] overflow-y-auto p-4 text-gray-300 font-mono"
          onClick={handleFocus}
          ref={scrollRef}
        >
          {history.map((item, index) => (
            <div key={index} className="mb-1 break-words leading-relaxed">
              {item.type === "input" && (
                <div className="flex gap-2 text-gray-400">
                  <span className="text-neon">➜</span>
                  <span className="text-blue-400">{item.path}</span>
                  <span>{item.content}</span>
                </div>
              )}
              {item.type === "output" && (
                <div className="text-gray-300 ml-4 whitespace-pre-wrap">
                  {item.content}
                </div>
              )}
              {item.type === "error" && (
                <div className="text-red-400 ml-4">{item.content}</div>
              )}
              {item.type === "success" && (
                <div className="text-green-400 ml-4">{item.content}</div>
              )}
            </div>
          ))}

          {/* Linha de Input Atual */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 mt-2"
          >
            {!isSudoMode ? (
              <>
                <span className="text-neon font-bold">➜</span>
                <span className="text-blue-400 font-bold">
                  {getDisplayPath()}
                </span>
              </>
            ) : (
              <span className="text-white font-bold">{t.passwordLabel}</span>
            )}

            <input
              ref={inputRef}
              type={isSudoMode ? "password" : "text"}
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                playTypingSound();
              }}
              className="flex-1 bg-transparent border-none outline-none text-white font-mono ml-1"
              autoComplete="off"
            />
          </form>
        </div>
      </div>
    </motion.div>
  );
}
