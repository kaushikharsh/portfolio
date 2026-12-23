import { existsSync, readFileSync } from 'node:fs'
import { expect, test } from 'vitest'

// Reads the built page as a visitor without JavaScript gets it. Run through `npm run check`.
const html = readFileSync('dist/index.html', 'utf8')

test.each(['Harsh Kaushik', 'Daimler Truck Innovation Center India', 'Senior Consultant', 'atmosol', 'Cognizant'])(
  'the page says %s before any script runs',
  (text) => expect(html).toContain(text),
)

test('links to LinkedIn', () => {
  expect(html).toContain('href="https://www.linkedin.com/in/harshkaushik123/"')
})

test('offers the resume only when the file ships with the site', () => {
  expect(html.includes('harsh-kaushik-resume.pdf')).toBe(existsSync('dist/harsh-kaushik-resume.pdf'))
})

test('does not publish a phone number', () => {
  expect(html.replace(/<(script|style)[\s\S]*?<\/\1>/g, '')).not.toMatch(/tel:|\d{3}-\d{3}-\d{4}/)
})

test('a shared link shows a preview image that ships with the site', () => {
  const image = html.match(/property="og:image" content="https:\/\/kaushikharsh\.github\.io\/portfolio\/([^"]+)"/)?.[1]
  expect(image).toBeDefined()
  expect(existsSync(`dist/${image}`)).toBe(true)
})
