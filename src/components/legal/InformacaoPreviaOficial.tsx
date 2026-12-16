interface InfoField {
  number: number;
  label: string;
  value: React.ReactNode;
  span?: boolean;
}

function InfoCard({ number, label, value, span }: InfoField) {
  return (
    <div className={`overflow-hidden rounded-xl border border-navy-100 ${span ? "sm:col-span-2" : ""}`}>
      <div className="bg-navy-950 px-4 py-2.5">
        <p className="text-xs font-semibold text-white">
          {number}. {label}
        </p>
      </div>
      <div className="bg-white px-4 py-3 text-sm leading-relaxed text-navy-700">{value}</div>
    </div>
  );
}

export function InformacaoPreviaOficial({
  title,
  fields,
  commissionTable,
  footerNotes,
}: {
  title: string;
  fields: InfoField[];
  commissionTable?: { lender: string }[];
  footerNotes?: React.ReactNode[];
}) {
  return (
    <div className="not-prose rounded-2xl border border-gold-200 bg-gold-50/40 p-5 sm:p-7">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-700">
        Modelo oficial · Banco de Portugal
      </p>
      <h2 className="mt-1 text-xl font-bold text-navy-950">{title}</h2>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {fields.map((field) => (
          <InfoCard key={field.number} {...field} />
        ))}
      </div>

      {commissionTable && (
        <div className="mt-3 overflow-hidden rounded-xl border border-navy-100">
          <div className="bg-navy-950 px-4 py-2.5">
            <p className="text-xs font-semibold text-white">
              14. Remuneração a pagar pelos mutuantes ou grupo de mutuantes ao intermediário de crédito pela
              intermediação de contratos de crédito à habitação
            </p>
          </div>
          <div className="overflow-x-auto bg-white">
            <table className="w-full text-left text-sm text-navy-700">
              <thead>
                <tr className="border-b border-navy-100 text-xs uppercase tracking-wide text-navy-400">
                  <th className="px-4 py-2 font-medium">Mutuantes ou grupo de mutuantes</th>
                  <th className="px-4 py-2 font-medium">Montante (€) das comissões ou outros incentivos</th>
                </tr>
              </thead>
              <tbody>
                {commissionTable.map((row) => (
                  <tr key={row.lender} className="border-b border-navy-50 last:border-0">
                    <td className="px-4 py-2.5">{row.lender}</td>
                    <td className="px-4 py-2.5 text-navy-500">
                      Esta informação será prestada na FINE (Ficha de Informação Normalizada Europeia)
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {footerNotes && (
        <ul className="mt-4 list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-navy-500">
          {footerNotes.map((note, i) => (
            <li key={i}>{note}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
