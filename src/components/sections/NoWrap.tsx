/** Що не можна рвати між рядками: «UX/UI-дизайнерка», «(DSGVO / GDPR)», «e-commerce», «E-Commerce». Не U+2011: його немає в шрифтах сайту. */
const unbroken = /(U[XI]\/U[XI]-\p{L}+|\(DSGVO \/ GDPR\)|e-commerce|E-Commerce)/u;

/** Текст зі словника, у якому слова з дефісом і скісною рискою не рвуться. У словнику при цьому лишається звичайний рядок. */
export function NoWrap({ children }: { children: string }) {
  return children.split(unbroken).map((part, index) =>
    index % 2 ? (
      <span key={index} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}
