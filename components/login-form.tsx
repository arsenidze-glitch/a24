'use client'

import { useState, type FormEvent } from 'react'
import { Eye, EyeOff } from 'lucide-react'

type Mode = 'login' | 'register'

export function LoginForm() {
  const [mode, setMode] = useState<Mode>('login')
  const [showPassword, setShowPassword] = useState(false)
  const [message, setMessage] = useState('')

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.checkValidity()) return form.reportValidity()
    const data = new FormData(form)
    if (mode === 'register' && data.get('password') !== data.get('confirm')) return setMessage('Паролі не збігаються.')
    setMessage(mode === 'login' ? 'Вхід стане доступним після підключення облікових записів. Оформити замовлення можна й без реєстрації.' : 'Реєстрація стане доступною після підключення облікових записів. Ваші дані не збережено.')
  }

  return <section className="shop-panel login-panel" aria-labelledby="login-heading">
    <h2 id="login-heading" className="sr-only">{mode === 'login' ? 'Вхід' : 'Реєстрація'}</h2>
    <div className="auth-tabs" role="tablist" aria-label="Вхід або реєстрація">
      {(['login', 'register'] as const).map(value => <button key={value} type="button" role="tab" aria-selected={mode === value} onClick={() => { setMode(value); setMessage('') }}>{value === 'login' ? 'Вхід' : 'Реєстрація'}</button>)}
    </div>
    <form className="auth-form" onSubmit={submit} noValidate key={mode}>
      {mode === 'register' && <label className="shop-field">Ім’я<input name="name" required autoComplete="given-name" maxLength={60} /></label>}
      <label className="shop-field">{mode === 'login' ? 'Email або телефон' : 'Email'}<input name="login" type={mode === 'login' ? 'text' : 'email'} required autoComplete={mode === 'login' ? 'username' : 'email'} maxLength={100} /></label>
      {mode === 'register' && <label className="shop-field">Телефон<input name="phone" type="tel" required autoComplete="tel" placeholder="+380 __ ___ __ __" maxLength={19} /></label>}
      <div className="shop-field">
        <label htmlFor="auth-password">Пароль</label>
        <div className="password-field">
          <input id="auth-password" name="password" type={showPassword ? 'text' : 'password'} required minLength={8} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} />
          <button type="button" className="icon-button" aria-label={showPassword ? 'Сховати пароль' : 'Показати пароль'} aria-pressed={showPassword} onClick={() => setShowPassword(value => !value)}>{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button>
        </div>
        {mode === 'register' && <small className="field-hint">Щонайменше 8 символів</small>}
      </div>
      {mode === 'register' && <label className="shop-field">Повторіть пароль<input name="confirm" type={showPassword ? 'text' : 'password'} required minLength={8} autoComplete="new-password" /></label>}
      {mode === 'login' ? <div className="auth-row">
        <label className="check-row"><input type="checkbox" name="remember" /> <span>Запам’ятати мене</span></label>
        <button type="button" className="text-button" onClick={() => setMessage('Відновлення пароля стане доступним після підключення облікових записів.')}>Забули пароль?</button>
      </div> : <label className="check-row"><input type="checkbox" name="consent" required /> <span>Погоджуюся з політикою конфіденційності</span></label>}
      <p className="form-message" role="status">{message}</p>
      <button type="submit" className="primary-action">{mode === 'login' ? 'Увійти' : 'Зареєструватися'}</button>
    </form>
  </section>
}
