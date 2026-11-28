import React from 'react';
import { ContentPage } from '../components/ContentPage';
import { useLanguage } from '../hooks/useLanguage';
import { getTranslation } from '../utils/translations';

interface Source {
  name: string;
  url: string;
  byline: { ro: string; en: string };
  body: { ro: string; en: string };
}

const SOURCES: Source[] = [
  {
    name: 'RecipeTin Eats',
    url: 'https://www.recipetineats.com/',
    byline: { ro: 'Nagi Maehashi · Australia', en: 'Nagi Maehashi · Australia' },
    body: {
      ro: 'Gust bogat și îndrăzneț, iar fiecare rețetă e testată atent și are cantitățile în grame. Notele ei explică ce poți înlocui și ce nu. Unele mâncăruri sunt bogate, așa că reduc adesea smântâna și untul.',
      en: "Bold, generous flavour, and every recipe is carefully tested with metric quantities. Her notes explain what you can swap and what you shouldn't. Some dishes are rich, so I often cut back the cream and butter.",
    },
  },
  {
    name: 'The Mediterranean Dish',
    url: 'https://www.themediterraneandish.com/',
    byline: { ro: 'Suzy Karadsheh · SUA', en: 'Suzy Karadsheh · USA' },
    body: {
      ro: 'Legume, leguminoase, pește și ierburi aromatice: exact genul de mâncare care îmi place cel mai mult. Rețetele sunt simple și de încredere. De obicei pun puțin mai puțin ulei de măsline.',
      en: 'Vegetables, legumes, fish and fresh herbs: exactly the kind of food I like most. The recipes are simple and dependable. I usually use a little less olive oil.',
    },
  },
  {
    name: 'BBC Good Food',
    url: 'https://www.bbcgoodfood.com/',
    byline: { ro: 'Revista Good Food · Marea Britanie', en: 'Good Food magazine · UK' },
    body: {
      ro: 'Rețete dezvoltate într-o bucătărie de test, cu cantități în grame și valori nutriționale pe porție. Sursa mea preferată pentru tocănițe și mâncăruri gătite încet. Fiind mulți autori, aleg rețetele cu multe evaluări bune.',
      en: 'Recipes developed in a test kitchen, with metric quantities and nutrition per serving. My go-to for stews and casseroles. With so many authors, I pick recipes that have plenty of good ratings.',
    },
  },
  {
    name: 'Hungry Healthy Happy',
    url: 'https://hungryhealthyhappy.com/',
    byline: { ro: 'Dannii Martin · Marea Britanie', en: 'Dannii Martin · UK' },
    body: {
      ro: 'Mâncare sănătoasă pentru familie, din ingrediente obișnuite de supermarket, cu rețete testate de trei ori și cantități în grame. Foarte bună pentru curry-uri rapide și mai ușoare și pentru cine în timpul săptămânii.',
      en: 'Healthy family food from ordinary supermarket ingredients, with triple-tested recipes and metric quantities. Great for quick, lighter curries and weeknight dinners.',
    },
  },
  {
    name: 'Budget Bytes',
    url: 'https://www.budgetbytes.com/',
    byline: { ro: 'Bucătărie de test · SUA', en: 'Test kitchen · USA' },
    body: {
      ro: 'Rețete simple și ieftine, testate în bucătăria lor, cu costul pe porție. Ideale pentru mesele de zi cu zi și pentru gătit în avans. Măsurile sunt americane, așa că le transform în grame.',
      en: 'Simple, inexpensive recipes tested in their own kitchen, with the cost per serving. Ideal for everyday meals and cooking ahead. Measurements are American, so I convert them to grams.',
    },
  },
  {
    name: 'Well Plated by Erin',
    url: 'https://www.wellplated.com/',
    byline: { ro: 'Erin Clarke · SUA', en: 'Erin Clarke · USA' },
    body: {
      ro: 'Cine sănătoase, cu multe proteine și legume, adesea cu iaurt grecesc în loc de smântână. Bună pentru bowl-uri și mâncăruri la cuptor. Măsurile sunt americane.',
      en: 'Healthy dinners with plenty of protein and vegetables, often using Greek yogurt instead of cream. Good for bowls and oven bakes. Measurements are American.',
    },
  },
  {
    name: 'Serious Eats',
    url: 'https://www.seriouseats.com/',
    byline: { ro: 'Cu J. Kenji López-Alt · SUA', en: 'With J. Kenji López-Alt · USA' },
    body: {
      ro: 'Rețete testate iar și iar, cu explicații despre de ce funcționează fiecare tehnică. Aici învăț metoda, apoi simplific pașii pentru zilele obișnuite.',
      en: 'Recipes tested over and over, with explanations of why each technique works. This is where I learn the method, then simplify the steps for everyday cooking.',
    },
  },
  {
    name: 'Aaron and Claire',
    url: 'https://aaronandclaire.com/',
    byline: { ro: 'Aaron Huh · Coreea de Sud', en: 'Aaron Huh · South Korea' },
    body: {
      ro: 'Mâncare coreeană și chinezească de casă, rapidă și plină de gust, gătită într-o tigaie obișnuită. Ai nevoie de câteva sosuri asiatice, dar se păstrează mult timp.',
      en: "Fast, punchy Korean and Chinese home cooking made in an ordinary frying pan. You'll need a few Asian sauces, but they keep for a long time.",
    },
  },
];

const domainOf = (url: string) => new URL(url).hostname.replace(/^www\./, '');

/** TrustedSourcesPage — the recipe websites the author trusts and adapts from. */
const TrustedSourcesPage: React.FC = () => {
  const { language } = useLanguage();
  const ro = language === 'ro';

  return (
    <ContentPage
      title={getTranslation('trustedSources', language)}
      intro={ro
        ? 'Acestea sunt site-urile în care am încredere pentru rețete de calitate. Le folosesc ca inspirație și le adaptez după gustul meu.'
        : 'These are the websites I trust for high-quality recipes. I use them as inspiration and adapt their recipes to my taste.'}
    >
      <ul role="list" className="mt-12 md:mt-16 border-t border-line">
        {SOURCES.map((source) => (
          <li key={source.name} className="py-7 md:py-9 border-b border-line">
            <h2 className="type-title md:text-xl lg:text-2xl text-ink text-pretty">{source.name}</h2>
            <p className="mt-1 text-sm text-ink-2">{source.byline[language]}</p>
            <p className="mt-3 max-w-[60ch] text-base leading-[1.6] text-ink-2 text-pretty">{source.body[language]}</p>
            <a
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center min-h-target mt-1 text-ui text-ink underline decoration-line-strong decoration-1 underline-offset-4 hover:decoration-current [overflow-wrap:anywhere]"
            >
              {domainOf(source.url)}
            </a>
          </li>
        ))}
      </ul>

      <aside className="mt-12 md:mt-16 bg-paper rounded-ctl p-5 md:px-6 md:py-[22px]">
        <p className="text-base leading-[1.6] text-ink-2">
          {ro
            ? 'Fiecare rețetă preluată are link-ul către original în notele rețetei.'
            : 'Every adapted recipe links to the original in its recipe notes.'}
        </p>
      </aside>
    </ContentPage>
  );
};

export default TrustedSourcesPage;
