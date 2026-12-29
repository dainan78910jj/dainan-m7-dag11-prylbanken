// Dag 11 · Refaktorering: label + input + felmeddelande fanns fyra gånger i formuläret. Nu ska det finnas på ETT ställe.
// UPPGIFT: bygg Textfalt så att det ger exakt samma HTML som de tre textfälten i NyPrylFormular:
//   <label>{etikett}<input name type="text" inputMode value onChange aria-invalid aria-describedby /></label>
//   och, bara om fel finns: <p id={`fel-${namn}`} className="formular__fel">{fel}</p>
//   aria-invalid={fel ? true : undefined}   aria-describedby={fel ? `fel-${namn}` : undefined}
// Gör sedan samma sak med Rullista (select) och byt ut fälten i NyPrylFormular. Testerna ska vara gröna hela vägen.
import type { ChangeEvent } from "react";

type TextfaltProps = {
  namn: string;
  etikett: string;
  varde: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  fel?: string;
  inputMode?: "numeric" | "text";
};

export default function Textfalt(props: TextfaltProps) {
  const FEL_ID = `fel-${props.namn}`;

  return (
    <>
      <label>
        {props.etikett}
        <input
          name={props.namn}
          type="text"
          inputMode={props.inputMode === "numeric" ? "numeric" : undefined}
          value={props.varde}
          onChange={props.onChange}
          aria-invalid={props.fel ? true : undefined}
          aria-describedby={props.fel ? FEL_ID : undefined}
        />
      </label>
      {props.fel && (
        <p id={FEL_ID} className="formular__fel">
          {props.fel}
        </p>
      )}
    </>
  );
}
