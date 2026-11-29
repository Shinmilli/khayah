import { useEffect } from 'react'
import { BoardSection, HeroSection, HomeNumbersSection, PartnersSection, StorySection } from '../features/home/sections'
import { useLocale } from '../i18n/LocaleContext'
import '../styles/home-redesign.css'

export function HomePage() {
  const { messages } = useLocale()
  useEffect(() => {
    document.title = messages.pages.defaultTitle
  }, [messages.pages.defaultTitle])
  return (
    <div className="home-page home-page--ko">
      <HeroSection />
      <HomeNumbersSection />
      <StorySection />
      <BoardSection />
      <PartnersSection />
    </div>
  )
}
