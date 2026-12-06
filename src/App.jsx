import { useState } from 'react'
import './App.css'

const Icon = ({ name, size = 20 }) => {
  const icons = {
    menu: <><path d="M4 6h16M4 12h16M4 18h16" /></>,
    sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>,
    moon: <path d="M20 15.5A8 8 0 0 1 8.5 4 8.5 8.5 0 1 0 20 15.5Z" />,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 20h4" /></>,
    eye: <><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" /><circle cx="12" cy="12" r="2.5" /></>,
    tasks: <><path d="M9 6h11M9 12h11M9 18h11" /><path d="M4 6h1M4 12h1M4 18h1" /></>,
  }
  return <svg className="icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[name]}</svg>
}

const SocialIcon = ({ name }) => (
  <span className={`social-${name}`} aria-label={name}>
    {name === 'github' && <svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.87c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.6 9.6 0 0 1 12 6.82c.85 0 1.71.11 2.51.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85V21c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/></svg>}
    {name === 'twitter' && <svg viewBox="0 0 24 24"><path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-6.5L6.3 22H3.1l7.4-8.5L2.8 2h6.4l4.5 5.9L18.9 2Zm-1.1 17.8h1.7L8.3 4.1H6.5l11.3 15.7Z"/></svg>}
    {name === 'linkedin' && <svg viewBox="0 0 24 24"><path d="M5.3 3.5A2.3 2.3 0 1 1 5.3 8a2.3 2.3 0 0 1 0-4.5ZM3.4 9.7h3.8V21H3.4V9.7Zm6.2 0h3.6v1.55h.05c.5-.95 1.73-1.95 3.55-1.95 3.8 0 4.5 2.5 4.5 5.75V21h-3.75v-5.32c0-1.27-.03-2.9-1.77-2.9-1.77 0-2.04 1.38-2.04 2.8V21H9.6V9.7Z"/></svg>}
  </span>
)

function App() {
  const [screen, setScreen] = useState('login')
  const [theme, setTheme] = useState('light')
  const [themeOpen, setThemeOpen] = useState(false)
  const [accountOpen, setAccountOpen] = useState(false)
  const [authName, setAuthName] = useState('')
  const [authEmail, setAuthEmail] = useState('')
  const [authPassword, setAuthPassword] = useState('')
  const [profileName, setProfileName] = useState('Youness KHAMUCHI')
  const [profileEmail, setProfileEmail] = useState('ykhamlichi@gmail.com')
  const [tasks, setTasks] = useState([
    { id: 1, title: 'tâche 1', date: 'Ajoutée le 09/03/2025' },
    { id: 2, title: 'tâche 2', date: 'Ajoutée le 09/03/2025' },
    { id: 3, title: 'tâche 3', date: 'Ajoutée le 09/03/2025' },
  ])
  const [taskText, setTaskText] = useState('')

  const themes = ['Light', 'Dark', 'Cupcake', 'Bumblebee', 'Emerald', 'Corporate', 'Synthwave', 'Retro', 'Cyberpunk', 'Valentine', 'Halloween', 'Garden', 'Forest', 'Aqua', 'Lofi', 'Pastel', 'Fantasy', 'Wireframe']
  const themeValue = (name) => name.toLowerCase()
  const addTask = () => {
    if (!taskText.trim()) return
    setTasks([...tasks, { id: Date.now(), title: taskText.trim(), date: 'Ajoutée maintenant' }])
    setTaskText('')
  }

  const header = (
    <header className="topbar">
      <button className="bare-btn" aria-label="Menu" onClick={() => setThemeOpen(!themeOpen)}><Icon name="menu" size={18} /></button>
      <button className="brand bare-btn" onClick={() => setScreen(screen === 'todo' ? 'todo' : 'login')}>To-Do App</button>
      <div className="header-actions">
        {screen === 'todo' && <span className="task-count"><Icon name="tasks" size={16} /><b>{tasks.length}</b></span>}
        {screen === 'todo' ? (
          <button className="bare-btn" onClick={() => setAccountOpen(!accountOpen)} aria-label="Compte">
            <img className="avatar" src="https://picsum.photos/seed/profile/80/80" alt="Profil" />
          </button>
        ) : null}
        <button className="bare-btn" onClick={() => setThemeOpen(!themeOpen)} aria-label="Changer le thème"><Icon name={theme === 'dark' ? 'moon' : 'sun'} size={18} /></button>
      </div>
    </header>
  )

  const footer = (
    <footer className="footer">
      <div className="footer-main">
        <section className="footer-brand">
          <h3>To-Do App</h3>
          <p>Gérez vos tâches efficacement avec<br />style et simplicité.</p>
        </section>
        <section>
          <h3>Liens Utiles</h3>
          <a href="#accueil">Accueil</a><a href="#apropos">À propos</a><a href="#contact">Contact</a><a href="#confidentialite">Politique de confidentialité</a>
        </section>
        <section>
          <h3>Resources</h3>
          <a href="#docs">Documentation</a><a href="#faq">FAQ</a><a href="#blog">Blog</a>
        </section>
        <section>
          <h3>Suivez-nous</h3>
          <div className="socials"><SocialIcon name="github" /><SocialIcon name="twitter" /><SocialIcon name="linkedin" /></div>
          <p className="copyright">© 2025 To-Do App. Tous droits<br />réservés.</p>
        </section>
      </div>
      <div className="footer-bottom">
        <p>© 2025 To-Do App. Tous droits réservés.<br />Réalisé par Youness KHAMUCHI IDRISSI.</p>
      </div>
      <div className="floating-tools"><button>⌘</button><button>‹</button></div>
    </footer>
  )

  return (
    <div className={`app theme-${theme}`} data-theme={theme}>
      {header}
      {themeOpen && (
        <aside className="theme-panel theme-drawer">
          <h2>Thèmes</h2>
          <div className="theme-list menu">
            {themes.map((item) => (
              <button key={item} className={`theme-option ${themeValue(item) === theme ? 'active' : ''}`} onClick={() => { setTheme(themeValue(item)); setThemeOpen(false) }}>{item}</button>
            ))}
          </div>
        </aside>
      )}

      {accountOpen && (
        <aside className="account-panel">
          <h2>COMPTE</h2>
          <div className="account-profile">
            <img src="https://picsum.photos/seed/profile/80/80" alt="Profil" />
            <div><strong>{profileName}</strong><span>{profileEmail}</span></div>
          </div>
          <button className="account-link">Paramètres</button>
          <button className="account-link" onClick={() => { setAccountOpen(false); setScreen('login') }}>Déconnexion</button>
        </aside>
      )}

      {screen !== 'todo' ? (
        <main className="auth-main">
          <form className="auth-card" onSubmit={(e) => {
            e.preventDefault()
            setProfileEmail(authEmail.trim() || 'ykhamlichi@gmail.com')
            setProfileName(screen === 'register'
              ? (authName.trim() || 'Utilisateur')
              : (authName.trim() || (authEmail.includes('@') ? authEmail.split('@')[0] : 'Utilisateur')))
            setScreen(screen === 'register' ? 'login' : 'todo')
          }}>
            <h1>{screen === 'register' ? 'Inscription' : 'Connexion'}</h1>
            {screen === 'register' && <input value={authName} onChange={(e) => setAuthName(e.target.value)} placeholder="Nom complet" aria-label="Nom complet" />}
            <input type="email" value={authEmail} onChange={(e) => setAuthEmail(e.target.value)} placeholder="Email" aria-label="Email" />
            <div className="password-field"><input type="password" value={authPassword} onChange={(e) => setAuthPassword(e.target.value)} placeholder="Mot de passe" aria-label="Mot de passe" /><button type="button" aria-label="Afficher le mot de passe"><Icon name="eye" size={16} /></button></div>
            {screen === 'register' && <div className="file-field"><button type="button">CHOISIR UN FICHIER</button><span>Aucun fichier choisi</span></div>}
            <button className="primary-btn" type="submit">{screen === 'register' ? 'S’inscrire' : 'Se connecter'}</button>
            <p className="switch-auth">
              {screen === 'register' ? 'Déjà un compte ? ' : 'Pas de compte ? '}
              <button type="button" onClick={() => setScreen(screen === 'register' ? 'login' : 'register')}>{screen === 'register' ? 'Connectez-vous' : 'Inscrivez-vous'}</button>
            </p>
          </form>
        </main>
      ) : (
        <main className="todo-main">
          <div className="todo-content">
            <h1>Ma To-Do List</h1>
            <div className="task-form">
              <input value={taskText} onChange={(e) => setTaskText(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && addTask()} placeholder="Nouvelle tâche" aria-label="Nouvelle tâche" />
              <button onClick={addTask}>Ajouter</button>
            </div>
            <div className="task-list">
              {tasks.map((task) => (
                <div className="task-row" key={task.id}>
                  <div><strong>{task.title}</strong><span>{task.date}</span></div>
                  <button onClick={() => setTasks(tasks.filter((item) => item.id !== task.id))}>Supprimer</button>
                </div>
              ))}
            </div>
          </div>
        </main>
      )}
      {footer}
    </div>
  )
}

export default App
