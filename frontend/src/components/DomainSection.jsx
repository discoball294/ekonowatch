import KPICard from './KPICard';

const DomainSection = ({ title, kpis }) => {
  return (
    <section>
      <div className="mb-4">
        <h2 className="text-xs font-medium uppercase tracking-wider text-[#64748B]">
          {title}
        </h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {kpis.map((kpi, index) => (
          <KPICard
            key={index}
            label={kpi.label}
            value={kpi.value}
            unit={kpi.unit}
            status={kpi.status}
            trend={kpi.trend}
            change={kpi.change}
            subtitle={kpi.subtitle}
          />
        ))}
      </div>
    </section>
  );
};

export default DomainSection;