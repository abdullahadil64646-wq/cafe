import { supabase } from '@/integrations/supabase/client'

export default function AuthButton() {
  const signInEmail = async () => {
    const email = prompt('Enter email for magic link')
    if (!email) return
    await supabase.auth.signInWithOtp({ email })
    alert('Check your email for the login link.')
  }

  const signInGoogle = () => supabase.auth.signInWithOAuth({ provider: 'google' })
  const signOut = () => supabase.auth.signOut()

  return (
    <div className="flex gap-2">
      <button className="btn" onClick={signInEmail}>Email link</button>
      <button className="btn" onClick={signInGoogle}>Google</button>
      <button className="btn" onClick={signOut}>Logout</button>
    </div>
  )

}
export { AuthButton }
