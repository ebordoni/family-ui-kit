import '@fontsource-variable/outfit'
import '@mantine/core/styles.css'
import '@mantine/dates/styles.css'
import '../src/styles.css'
import { FamilyProvider } from '../src'
import type { Preview } from '@storybook/react-vite'

const preview: Preview = {
  globalTypes: { theme: { description: 'Tema', toolbar: { title: 'Tema', items: ['light', 'dark'], dynamicTitle: true } } },
  initialGlobals: { theme: 'light' },
  decorators: [(Story, context) => <FamilyProvider key={context.globals.theme} defaultColorScheme={context.globals.theme === 'dark' ? 'dark' : 'light'}><div style={{ background: 'var(--family-paper)', minHeight: '100vh', padding: 24 }}><Story /></div></FamilyProvider>],
  parameters: { layout: 'fullscreen', a11y: { test: 'error' } },
}
export default preview
