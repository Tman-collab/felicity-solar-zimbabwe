export interface HarareShowroomStatus {
  isOpen: boolean;
  statusLabel: string;
  subLabel: string;
  harareTimeFormatted: string;
}

/**
 * Computes real-time showroom walk-in availability at 45 Glenara Ave S, Eastlea, Harare
 * based on Central Africa Time (CAT / UTC+2).
 * Hours:
 * - Mon–Fri: 08:00 – 17:00
 * - Saturday: 08:30 – 13:00
 * - Sunday: WhatsApp 24/7 Emergency Desk
 */
export function getHarareShowroomStatus(now: Date = new Date()): HarareShowroomStatus {
  // Convert current time to Harare UTC+2
  const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
  const harareDate = new Date(utcMs + 2 * 3600000);

  const day = harareDate.getDay(); // 0 = Sun, 1 = Mon, ..., 6 = Sat
  const hours = harareDate.getHours();
  const minutes = harareDate.getMinutes();
  const totalMinutes = hours * 60 + minutes;

  const harareTimeFormatted = harareDate.toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }) + ' CAT';

  // Monday - Friday (8:00 AM - 5:00 PM => 480 to 1020)
  if (day >= 1 && day <= 5) {
    if (totalMinutes >= 480 && totalMinutes < 960) {
      return {
        isOpen: true,
        statusLabel: 'OPEN NOW · WALK-INS WELCOME',
        subLabel: `Eastlea Hub open until 17:00 (${harareTimeFormatted})`,
        harareTimeFormatted,
      };
    }
    if (totalMinutes >= 960 && totalMinutes < 1020) {
      return {
        isOpen: true,
        statusLabel: 'CLOSING SOON · OPEN UNTIL 17:00',
        subLabel: `Walk-ins open at 45 Glenara Ave S (${harareTimeFormatted})`,
        harareTimeFormatted,
      };
    }
  }

  // Saturday (8:30 AM - 1:00 PM => 510 to 780)
  if (day === 6) {
    if (totalMinutes >= 510 && totalMinutes < 750) {
      return {
        isOpen: true,
        statusLabel: 'OPEN NOW · SATURDAY SHOWROOM',
        subLabel: `Open until 13:00 for inspections (${harareTimeFormatted})`,
        harareTimeFormatted,
      };
    }
    if (totalMinutes >= 750 && totalMinutes < 780) {
      return {
        isOpen: true,
        statusLabel: 'CLOSING SOON · SATURDAY DESK',
        subLabel: `Closes at 13:00 (${harareTimeFormatted})`,
        harareTimeFormatted,
      };
    }
  }

  return {
    isOpen: false,
    statusLabel: '24/7 WHATSAPP DESK ACTIVE',
    subLabel: `Showroom reopens 08:00 CAT · Current Harare time: ${harareTimeFormatted}`,
    harareTimeFormatted,
  };
}
