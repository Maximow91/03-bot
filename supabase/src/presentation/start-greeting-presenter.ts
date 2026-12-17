export const startGreetingPresenter = {
  greeting(firstName?: string): string {
    const hello = firstName ? `👋 Привет, ${firstName}!` : "👋 Привет!";
    return `${hello} Я умею конвертировать валюты и показывать погоду.\nПопробуй, например:\n/convert 100 USD EUR\n/weather Минск`;
  },
};
