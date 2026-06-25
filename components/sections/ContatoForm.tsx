"use client";

import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";

const assuntos = [
  "Sugerir um universo",
  "Reportar uma correção",
  "Parceria / imprensa",
  "Só quero dar um oi",
];

export function ContatoForm() {
  const [enviado, setEnviado] = useState(false);

  if (enviado) {
    return (
      <div className="card-vidro flex flex-col items-center justify-center p-12 text-center">
        <CheckCircle2 className="h-14 w-14 text-ciano-300" />
        <h3 className="mt-5 text-2xl font-bold text-white">Mensagem enviada!</h3>
        <p className="mt-2 max-w-sm text-sm text-plasma-100/65">
          Valeu por entrar em contato com o GeekVerso. Vamos responder o mais
          rápido que a velocidade da luz permitir. ⚡
        </p>
        <button
          onClick={() => setEnviado(false)}
          className="mt-6 rounded-full border border-white/15 bg-white/5 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-white/15"
        >
          Enviar outra mensagem
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setEnviado(true);
      }}
      className="card-vidro space-y-5 p-6 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Campo label="Seu nome" id="nome">
          <input
            id="nome"
            required
            placeholder="Como te chamamos?"
            className="input-geek"
          />
        </Campo>
        <Campo label="E-mail" id="email">
          <input
            id="email"
            type="email"
            required
            placeholder="voce@email.com"
            className="input-geek"
          />
        </Campo>
      </div>

      <Campo label="Assunto" id="assunto">
        <select id="assunto" className="input-geek" defaultValue={assuntos[0]}>
          {assuntos.map((a) => (
            <option key={a} value={a} className="bg-espaco-900">
              {a}
            </option>
          ))}
        </select>
      </Campo>

      <Campo label="Mensagem" id="mensagem">
        <textarea
          id="mensagem"
          required
          rows={5}
          placeholder="Conta pra gente o que você tem em mente..."
          className="input-geek resize-none"
        />
      </Campo>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-plasma-500 to-magenta-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-plasma-900/40 transition-all hover:from-plasma-400 hover:to-magenta-400"
      >
        Enviar mensagem
        <Send className="h-4 w-4" />
      </button>

      <style jsx>{`
        :global(.input-geek) {
          width: 100%;
          border-radius: 0.9rem;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: rgba(255, 255, 255, 0.04);
          padding: 0.7rem 1rem;
          font-size: 0.875rem;
          color: #fff;
          outline: none;
          transition: border-color 0.2s, background 0.2s;
        }
        :global(.input-geek::placeholder) {
          color: rgba(232, 230, 245, 0.4);
        }
        :global(.input-geek:focus) {
          border-color: rgba(214, 51, 245, 0.6);
          background: rgba(255, 255, 255, 0.08);
        }
      `}</style>
    </form>
  );
}

function Campo({
  label,
  id,
  children,
}: {
  label: string;
  id: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-sm font-medium text-plasma-100/80"
      >
        {label}
      </label>
      {children}
    </div>
  );
}
