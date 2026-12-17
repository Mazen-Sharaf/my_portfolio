export function calculateAge(
  isoBirthDate: string,
  today: Date = new Date(),
): number {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoBirthDate);
  if (!match) {
    throw new Error(`Invalid ISO date: ${isoBirthDate}`);
  }

  const [, year, month, day] = match.map(Number) as [
    number,
    number,
    number,
    number,
  ];
  let age = today.getFullYear() - year;
  const currentMonth = today.getMonth() + 1;
  const birthdayNotYetReached =
    currentMonth < month || (currentMonth === month && today.getDate() < day);

  if (birthdayNotYetReached) {
    age -= 1;
  }
  return age;
}
