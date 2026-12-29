// Dag 11 · Samma idé som Textfalt, fast för en <select>.
// UPPGIFT: flytta select-delen från NyPrylFormular hit. Första <option value=""> visar tomtVal, sedan en option per alternativ.
import type { ChangeEvent, PropsWithChildren } from "react";

type RullistaProps = {
  namn: string;
  etikett: string;
  varde: string;
  onChange: (e: ChangeEvent<HTMLSelectElement>) => void;
  alternativ: string[];
  tomtVal: string;
  fel?: string;
};

export default function Rullista(props: RullistaProps) {
  const FEL_ID = `fel-${props.namn}`;

  return (
    <>
      <label>
        {props.etikett}
        <select
          name={props.namn}
          value={props.varde}
          onChange={props.onChange}
          aria-invalid={props.fel ? true : undefined}
          aria-describedby={props.fel ? FEL_ID : undefined}
        >
          <option value="">{props.tomtVal}</option>
          {props.alternativ.map((k: string) => (
            <option key={k} value={k}>
              {k}
            </option>
          ))}
        </select>
      </label>
      {props.fel && (
        <p id={FEL_ID} className="formular__fel">
          {props.fel}
        </p>
      )}
      ;
    </>
  );
}
