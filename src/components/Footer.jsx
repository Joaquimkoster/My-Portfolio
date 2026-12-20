export default function Footer({ t }) {
  return (
    <footer className="footer">
      <a className="brand" href="#home"><span>Joaquim Köster</span></a>
      <span>{t('hero.focus').split('|').join(' / ')}</span>
      <a href="mailto:joaquim.koster@hotmail.com">joaquim.koster@hotmail.com ↗</a>
    </footer>
  )
}
