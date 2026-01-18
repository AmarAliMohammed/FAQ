import type { FAQItem } from '../types/faq'


export const faqData: FAQItem[] = [
  {
    id: 1,
    category: 'Generalt',
    question: 'Hvem er du?',
    answer:
      'Mit navn er Amar Ali, jeg er en uddannet datamatiker, og jeg arbejder med softwareudvikling for virksomheder, hvor jeg har blandt andet designet applikationer, mobilapps og hjemmesider.',
      images: [
      '/media/Billede.png',
    ],
    video: '/media/Photo-app.mp4',
  },
  {
    id: 2,
    category: 'Motivation',
    question: 'Hvad interesserede dig om virksomheden?',
    answer: 'Jeg har set hvordan Novicell hjælper virksomheder med at gro ved hjælp af digitale løsninger, hvilket er noget jeg har meget erfaring med fra forskellige stede, og jeg har en passion for at skabe løsninger der forbedre arbejdsprocesser, både profesionelt, og i hverdagen.',
    images: [
      '/media/App_kalender_side.png',
      '/media/Konverter_side.png',
    ],
  },
  {
    id: 3,
    category: 'Bidrag',
    question: 'Hvad kan du bringe til virksomheden?',
    answer: 'Jeg har god erfaring med forntend udvikling, fra forskellige virksomheder jeg har arbejdet med, og jeg har også arbejdet med teams, og andre intersanter for at udvikle skrædersyget løsninger. Jeg har også studeret projektledelse, og har indraget det i den måde jeg formidler information, for at skabe god kommunikation mellem aller involveret.',
    video: '/media/AI-Assist-test.mp4',
  },
]
