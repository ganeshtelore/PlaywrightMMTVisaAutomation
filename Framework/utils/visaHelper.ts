import fs from "fs";
import path from "path";

export function displayDateFormatter(
  dateInput1: string | Date,
  dateInput2: string | Date,
  monthOffset: number = 0
): Record<string, any> {
  try {
    const parseDate = (dateInput: string | Date): Date => {
      if (typeof dateInput === 'string') {
       
        const dmyRegex = /^\d{2}\/\d{2}\/\d{4}$/;
        if (dmyRegex.test(dateInput)) {
          const [day, month, year] = dateInput.split('/').map(Number);
          return new Date(year, month - 1, day);
        }

      
        return new Date(dateInput);
      }
      return dateInput;
    };

    const dt1 = parseDate(String(dateInput1));
    const dt2 = parseDate(String(dateInput2));

    const today = new Date();
    let baseYear = today.getFullYear();
    let baseMonth = today.getMonth() + 1 + Number(monthOffset);

    while (baseMonth > 12) {
      baseMonth -= 12;
      baseYear += 1;
    }

    let nextMonth = baseMonth + 1;
    let nextYear = baseYear;

    if (nextMonth > 12) {
      nextMonth = 1;
      nextYear += 1;
    }

    const isValidMonth = (dt: Date): boolean => {
      const year = dt.getFullYear();
      const month = dt.getMonth() + 1;

      if (year === baseYear && month === baseMonth) return true;
      if (year === nextYear && month === nextMonth) return true;
      return false;
    };

    const date1Found = isValidMonth(dt1);
    const date2Found = isValidMonth(dt2);

    console.log('DT1:', dt1);
    console.log('DT2:', dt2);
    console.log('DT2 < DT1 ?', dt2 < dt1);

    if (dt2 < dt1) {
      return {
        status: 'ERROR',
        msg: 'Return date before departure',
      };
    }

    const formatDisplay = (dt: Date): string =>
      dt.toDateString(); 

    const formatVerified = (dt: Date): string =>
      `${dt.toLocaleDateString('en-US', { weekday: 'short' })}, ${dt.getDate()} ${dt.toLocaleDateString('en-US', { month: 'short' })} ${dt.getFullYear()}`;

    return {
      status: 'OK',
      start_display: formatDisplay(dt1),
      end_display: formatDisplay(dt2),
      start_datefound: date1Found,
      end_datefound: date2Found,
      start_year: dt1.getFullYear(),
      start_month: dt1.getMonth() + 1,
      start_day: dt1.getDate(),
      end_year: dt2.getFullYear(),
      end_month: dt2.getMonth() + 1,
      end_day: dt2.getDate(),
      base_year: baseYear,
      base_month: baseMonth,
      dept_date_verified: formatVerified(dt1),
      return_date_verified: formatVerified(dt2),
    };
  } catch (e: any) {
    return {
      status: 'ERROR',
      msg: e.message || String(e),
      start_datefound: false,
      end_datefound: false,
    };
  }
}


export function dayNameFetcher(
  startDate: string,
  endDate: string
): Record<string, any> {
  try {
    const parseDate = (dateStr: string): Date => {
      const dmyRegex = /^\d{2}\/\d{2}\/\d{4}$/;
      if (dmyRegex.test(dateStr)) {
        const [day, month, year] = dateStr.split('/').map(Number);
        return new Date(year, month - 1, day);
      }

      return new Date(dateStr);
    };

    const startDt = parseDate(startDate);
    const endDt = parseDate(endDate);

    const startDay = startDt.toLocaleDateString('en-US', { weekday: 'long' });
    const endDay = endDt.toLocaleDateString('en-US', { weekday: 'long' });

    const formatDisplay = (dt: Date): string =>
      `${dt.toLocaleDateString('en-US', { weekday: 'short' })}, ${dt
        .getDate()
        .toString()
        .padStart(2, '0')} ${dt.toLocaleDateString('en-US', {
        month: 'short',
      })} ${dt.getFullYear()}`;

    return {
      startday: startDay,
      endday: endDay,
      start_display: formatDisplay(startDt),
      end_display: formatDisplay(endDt),
    };
  } catch (e: any) {
    return {
      status: 'ERROR',
      msg: e.message || String(e),
    };
  }
}

export function selectedDayFetcher(
  startDay: number | string,
  endDay: number | string
): Record<string, any> {
  try {
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth() + 1; 

    const start_day = Number(startDay);
    const end_day = Number(endDay);


    const lastDayCurrentMonth = new Date(year, month, 0).getDate();
    if (start_day < 1 || start_day > lastDayCurrentMonth) {
      return {
        status: "ERROR",
        msg: `Start day ${start_day} is invalid for current month`,
      };
    }

    let nextMonth: number;
    let nextYear: number;

    if (month === 12) {
      nextMonth = 1;
      nextYear = year + 1;
    } else {
      nextMonth = month + 1;
      nextYear = year;
    }

    const lastDayNextMonth = new Date(nextYear, nextMonth, 0).getDate();
    if (end_day < 1 || end_day > lastDayNextMonth) {
      return {
        status: "ERROR",
        msg: `End day ${end_day} is invalid for next month`,
      };
    }

    const startDate = new Date(year, month - 1, start_day);
    const endDate = new Date(nextYear, nextMonth - 1, end_day);

    const formatDate = (dt: Date): string =>
      `${dt.getDate().toString().padStart(2, "0")}/${(dt.getMonth() + 1)
        .toString()
        .padStart(2, "0")}/${dt.getFullYear()}`;

    return {
      status: "OK",
      startdate: formatDate(startDate),
      enddate: formatDate(endDate),
    };
  } catch (e: any) {
    return {
      status: "ERROR",
      msg: e.message || String(e),
    };
  }
}

function parseDDMMYYYY(dateStr: string): Date {
  const [dd, mm, yyyy] = dateStr.split('/').map(Number);
  return new Date(yyyy, mm - 1, dd);
}

export function formatDateRange(
  departureDate: string | Date,
  returnDate: string | Date
): string {

  const dep =
    typeof departureDate === 'string'
      ? parseDDMMYYYY(departureDate)
      : departureDate;

  const ret =
    typeof returnDate === 'string'
      ? parseDDMMYYYY(returnDate)
      : returnDate;

  if (isNaN(dep.getTime()) || isNaN(ret.getTime())) {
    throw new Error('Invalid date input');
  }

  const options: Intl.DateTimeFormatOptions = {
    day: '2-digit',
    month: 'short',
  };

  return `${dep.toLocaleDateString('en-GB', options)} - ${ret.toLocaleDateString(
    'en-GB',
    options
  )}`;
}

export function formatTwoDates(date1: string, date2: string) {
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", 
                        "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    const formatDate = (dateStr: string) => {
        const [day, month, year] = dateStr.split('/').map(Number);
        return `${day} ${monthNames[month - 1]} ${year}`;
    };

    return {
        formattedDate1: formatDate(date1),
        formattedDate2: formatDate(date2)
    };
}

export function getTestDataByID(
  filePath: string,
  test_id: number
): Record<string, any> | undefined {

  const absolutePath = path.resolve(filePath);
  const rawData = fs.readFileSync(absolutePath, "utf-8");
  const data = JSON.parse(rawData);

  return data.find((item: any) => item.tc_id === test_id);
}
