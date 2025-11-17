'use client';

interface ScheduleGridProps {
  dateRange: {
    start: Date;
    end: Date;
  };
}

export default function ScheduleGrid({ dateRange }: ScheduleGridProps) {
  const departments = [
    {
      name: 'Back of House',
      sections: [
        { type: 'header', label: 'Open Shifts' },
        {
          type: 'role',
          name: 'Cook',
          bgColor: 'bg-orange-100',
          textColor: 'text-orange-900',
        },
        {
          type: 'role',
          name: 'Dishwasher',
          bgColor: 'bg-blue-100',
          textColor: 'text-blue-900',
        },
        {
          type: 'role',
          name: 'Manager',
          bgColor: 'bg-green-100',
          textColor: 'text-green-900',
        },
      ],
    },
    {
      name: 'Front of House',
      sections: [
        { type: 'header', label: 'Open Shifts' },
        {
          type: 'role',
          name: 'Server',
          bgColor: 'bg-orange-100',
          textColor: 'text-orange-900',
        },
        {
          type: 'role',
          name: 'Host',
          bgColor: 'bg-blue-100',
          textColor: 'text-blue-900',
        },
        {
          type: 'role',
          name: 'Manager',
          bgColor: 'bg-yellow-100',
          textColor: 'text-yellow-900',
        },
      ],
    },
  ];

  const getDays = () => {
    const days = [];
    const current = new Date(dateRange.start);
    while (current <= dateRange.end) {
      days.push(new Date(current));
      current.setDate(current.getDate() + 1);
    }
    return days;
  };

  const days = getDays();
  const dayLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const temps = [61, 73, 73, 82, 82, 84, 85];

  return (
    <div className="p-6">
      {/* Week Header */}
      <div className="mb-6 grid grid-cols-8 gap-2">
        <div></div>
        {days.map((day, i) => (
          <div key={i} className="text-center">
            <div className="text-xs font-semibold text-muted-foreground">
              {dayLabels[day.getDay()]}
            </div>
            <div className="mt-1 text-sm font-bold">{day.getDate()}</div>
            <div className="mt-1 text-xs text-muted-foreground">
              {day.toLocaleDateString('en-US', { month: 'short' })}
            </div>
            <div className="mt-2 text-xs font-medium text-orange-500">
              {temps[i]}°F
            </div>
          </div>
        ))}
      </div>

      {/* Schedule Sections */}
      <div className="space-y-6">
        {departments.map((dept, deptIdx) => (
          <div key={deptIdx}>
            {/* Department Header */}
            <div className="mb-0 rounded-t-lg bg-gray-700 px-4 py-2 font-semibold text-white">
              {dept.name}
            </div>

            {/* Roles */}
            {dept.sections.map((section, sectionIdx) => (
              <div key={sectionIdx}>
                {section.type === 'header' ? (
                  <div className="grid grid-cols-8 gap-2 bg-gray-200">
                    <div className="px-4 py-3 text-sm font-semibold text-gray-700">
                      {section.label}
                    </div>
                    {days.map((_, i) => (
                      <div key={i} className="border-l border-gray-300"></div>
                    ))}
                  </div>
                ) : (
                  <div className={`grid grid-cols-8 gap-2 ${section.bgColor}`}>
                    <div className="flex items-center justify-between px-4 py-3">
                      <span
                        className={`text-sm font-medium ${section.textColor}`}
                      >
                        {section.name}
                      </span>
                    </div>
                    {days.map((_, i) => (
                      <div
                        key={i}
                        className={`flex items-center justify-center border-l border-orange-200 p-3`}
                      >
                        {i === 0 && (
                          <button className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900">
                            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-gray-300">
                              <span className="text-xs">+</span>
                            </div>
                            <span className="text-xs underline">
                              Add employee
                            </span>
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
