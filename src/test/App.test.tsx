import { describe, it, expect } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from '../hooks/useLanguage';
import { TextSizeProvider } from '../hooks/useTextSize';
import { ThemeProvider } from '../hooks/useTheme';
import HomePage from '../pages/HomePage';
import AboutPage from '../pages/AboutPage';
import CookingBasicsPage from '../pages/CookingBasicsPage';
import TrustedSourcesPage from '../pages/TrustedSourcesPage';
import RecipePage from '../pages/RecipePage';

// Wrapper component for tests
const TestWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <LanguageProvider>
    <TextSizeProvider>
      <ThemeProvider>
        {children}
      </ThemeProvider>
    </TextSizeProvider>
  </LanguageProvider>
);

describe('App Routing', () => {
  it('renders home page at root path', async () => {
    render(
      <TestWrapper>
        <MemoryRouter initialEntries={['/']}>
          <Routes>
            <Route path="/" element={<HomePage />} />
          </Routes>
        </MemoryRouter>
      </TestWrapper>
    );
    
    // Wait for lazy loaded component - now shows category headings instead of "All Recipes"
    // Check for one of the category headings (in Romanian since that's the default)
    // Categories appear in multiple places (side menu and main content), so we use findAllByText
    const categoryHeadings = await screen.findAllByText(/Mic Dejun|Paste|Stir-Fry/);
    expect(categoryHeadings.length).toBeGreaterThan(0);
  });

  it('renders about page at /about path', async () => {
    render(
      <TestWrapper>
        <MemoryRouter initialEntries={['/about']}>
          <Routes>
            <Route path="/about" element={<AboutPage />} />
          </Routes>
        </MemoryRouter>
      </TestWrapper>
    );
    
    // "Despre" appears in multiple places (menu links and page heading)
    const headings = await screen.findAllByText('Despre');
    expect(headings.length).toBeGreaterThan(0);
  });

  it('renders cooking basics page at /cooking-basics path', async () => {
    render(
      <TestWrapper>
        <MemoryRouter initialEntries={['/cooking-basics']}>
          <Routes>
            <Route path="/cooking-basics" element={<CookingBasicsPage />} />
          </Routes>
        </MemoryRouter>
      </TestWrapper>
    );
    
    // "Bazele Gătitului" appears in multiple places (menu links and page heading)
    const headings = await screen.findAllByText('Bazele Gătitului');
    expect(headings.length).toBeGreaterThan(0);
  });

  it('renders trusted sources page with external links that open safely', async () => {
    render(
      <TestWrapper>
        <MemoryRouter initialEntries={['/trusted-sources']}>
          <Routes>
            <Route path="/trusted-sources" element={<TrustedSourcesPage />} />
          </Routes>
        </MemoryRouter>
      </TestWrapper>
    );

    expect(await screen.findByRole('heading', { level: 1, name: 'Surse de Încredere' })).toBeDefined();
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(8);
    const link = screen.getByRole('link', { name: 'recipetineats.com' });
    expect(link.getAttribute('href')).toBe('https://www.recipetineats.com/');
    expect(link.getAttribute('target')).toBe('_blank');
    expect(link.getAttribute('rel')).toBe('noopener noreferrer');
  });

  it('renders recipe page with valid recipe ID', async () => {
    render(
      <TestWrapper>
        <MemoryRouter initialEntries={['/recipe/boil-rice']}>
          <Routes>
            <Route path="/recipe/:id" element={<RecipePage />} />
          </Routes>
        </MemoryRouter>
      </TestWrapper>
    );
    
    // Test with one of our actual recipe IDs - should show ingredients section
    const ingredientsHeading = await screen.findByText('Ingrediente');
    expect(ingredientsHeading).toBeDefined();
    expect(screen.queryByText('Nutriție')).toBeNull();
  });

  it('shows nutrition data only on the Marry Me Chicken Pasta recipe', async () => {
    render(
      <TestWrapper>
        <MemoryRouter initialEntries={['/recipe/marry-me-chicken-pasta']}>
          <Routes>
            <Route path="/recipe/:id" element={<RecipePage />} />
          </Routes>
        </MemoryRouter>
      </TestWrapper>
    );

    const nutritionTab = await screen.findByRole('tab', { name: 'Nutriție' });
    fireEvent.click(nutritionTab);

    expect(nutritionTab.getAttribute('aria-selected')).toBe('true');
    expect(screen.getByRole('tabpanel', { name: 'Nutriție' })).toBeDefined();
    expect(screen.getByText('770')).toBeDefined();
    expect(screen.getByText('Scor nutrițional')).toBeDefined();
    expect(screen.getByText('Potasiu')).toBeDefined();
    expect(screen.getByText('76% VZ')).toBeDefined();
    expect(screen.getByRole('img', { name: /Proteine 20%/ })).toBeDefined();

    fireEvent.click(screen.getByRole('button', { name: 'De limitat' }));
    expect(screen.queryByText('Potasiu')).toBeNull();
    expect(screen.getByText('Grăsimi saturate')).toBeDefined();
  });
});
