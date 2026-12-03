import { useEffect, useRef, useState } from "react";
import { contato } from "../data/contato";

/**
 * Links `mailto:` só abrem algo quando o computador tem um programa de e-mail padrão; quem usa e-mail
 * pelo navegador clica e nada acontece. Por isso, ao clicar, o endereço também é copiado, e o link mostra
 * "copiado" por alguns segundos. O `mailto:` continua funcionando para quem tem programa de e-mail.
 */
export function useCopiaEmail(endereco: string = contato.email) {
  const [copiado, setCopiado] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const aoClicar = () => {
    navigator.clipboard
      ?.writeText(endereco)
      .then(() => {
        setCopiado(true);
        window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => setCopiado(false), 4000);
      })
      .catch(() => {});
  };

  return { copiado, aoClicar };
}
