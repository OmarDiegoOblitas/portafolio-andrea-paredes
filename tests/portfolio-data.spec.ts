import { describe, expect, it } from 'vitest'
import { portfolioData } from '../app/data/portfolio'

describe('portfolioData', () => {
  it('has required profile and at least one project', () => {
    expect(portfolioData.profile.name.length).toBeGreaterThan(0)
    expect(portfolioData.projects.length).toBeGreaterThan(0)
  })
})
