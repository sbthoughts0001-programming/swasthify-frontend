export default function DashboardCards() {
    const cards = [
        { title: "Health Records", value: 0, subtitle: "Total records saved" },
        { title: "Medications", value: 0, subtitle: "Active medications" },
        { title: "Doctor Visits", value: 0, subtitle: "Visits recorded" },
        { title: "Family Members", value: 0, subtitle: "Family profiles" },
    ];

    return (
        <div className="card-grid">
            {cards.map((c, i) => (
                <div className="stat-card" key={i}>
                    <h3>{c.title}</h3>
                    <h1>{c.value}</h1>
                    <p>{c.subtitle}</p>
                </div>
            ))}
        </div>
    );
}
