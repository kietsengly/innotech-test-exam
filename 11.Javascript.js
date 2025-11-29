function workingDays(year) {

    const holidays = [
        "01-07",  // Jan1  (countdown) Jan 7(Victory Over Genocide Day)
        "04-13", "04-14", "04-15", // (Khmer New Year)
        "11-09"   // Nov 9 (Independence Day)
    ];

    let workdays = 0;

    for (let month = 0; month < 12; month++) {
        let date = new Date(year, month, 1);

        while (date.getMonth() === month) {

            let day = date.getDay();
            let mmdd = ("0" + (month+1)).slice(-2) + "-" + ("0" + date.getDate()).slice(-2);

            if (holidays.includes(mmdd)) {
                // skip holiday
            } 
            else if (day === 0) {
                // Sunday no work
            }
            else if (day === 6) {
                // Saturday (half day)
                workdays += 0.5;
            }
            else {
                workdays += 1;
            }

            date.setDate(date.getDate() + 1);
        }
    }

    return workdays;
}

console.log(workingDays(2025));
