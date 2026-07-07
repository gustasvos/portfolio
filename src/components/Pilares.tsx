export default function Pilares() {
    return (
        <section id="pilares" className="py-20 px-6 max-w-5xl mx-auto">
            <p className="font-mono text-xs tracking-widest text-primary uppercase opacity-70 mb-10">
                // cultura
            </p>

            <div className="card bg-base-200 border border-base-300">
                <div className="card-body p-8 gap-8">

                    {/* Título do pilar */}
                    <div className="flex items-start gap-3">
                        {/* <span className="font-mono text-2xl font-bold text-primary/25 select-none leading-none mt-0.5 shrink-0">
                            01
                        </span> */}
                        <div>
                            <p className="font-mono text-xs text-primary/60 uppercase tracking-wide mb-1">
                                pilar de cultura
                            </p>
                            <h3 className="text-xl font-semibold">Uma Embraer, Um Só Time - One Team</h3>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">

                        {/* Identificação */}
                        <div className="space-y-2">
                            <div className="border-l-2 border-primary/30 pl-3">
                                <p className="font-mono text-xs text-primary/60 uppercase tracking-wide mb-3">
                                    identificação
                                </p>
                                <p className="text-sm text-base-content/70 leading-relaxed">
                                    {/* Responda: Qual pilar de cultura você mais se identifica e por quê */}
                                    Facilmente o pilar que mais me identifico. Hoje vejo o desenvolvimento de software quase exclusivamente como um trabalho em equipe.
                                    Atualmente minha trajetória na área passa muito por trabalhar com pessoas competentes e <strong>principalmente confiáveis</strong>,
                                    e levo como uma das minhas principais responsabilidades a de contribuir na construção de um ambiente que permita essa característica para todos.
                                </p>
                            </div>
                        </div>

                        {/* Impacto no desenvolvimento */}
                        <div className="space-y-2">
                            <div className="border-l-2 border-primary/30 pl-3">
                                <p className="font-mono text-xs text-primary/60 uppercase tracking-wide mb-3">
                                    impacto no desenvolvimento
                                </p>
                                <p className="text-sm text-base-content/70 leading-relaxed">
                                    {/* Responda: Como esse pilar pode impulsionar seu desenvolvimento */}
                                    Para mim, uma boa equipe vem principalmente da confiança entre os membros, e isso só acontece com o empenho de todos a fim de atingir esse objetivo.
                                    Portanto esta vontade me traz evolução em quesitos técnicos e sociais, e parece não haver pontos negativos em construir uma equipe assim, visto que 
                                    expande os limites de crescimento de todos com a troca de experiência e aumento da eficiência.
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    )
}