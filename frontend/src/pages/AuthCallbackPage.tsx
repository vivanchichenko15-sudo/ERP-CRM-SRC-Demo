import { useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'

export default function AuthCallbackPage() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const { setAuth, checkAuth } = useAuthStore()

  useEffect(() => {
    const token = searchParams.get('token')
    
    if (token) {
      // Декодировать JWT чтобы получить данные пользователя
      const payload = JSON.parse(atob(token.split('.')[1]))
      
      setAuth(
        {
          id: payload.sub,
          email: payload.email,
          firstName: '',
          lastName: '',
          role: payload.role,
          isApproved: true,
        },
        token
      )
      
      navigate('/')
    } else {
      checkAuth().then(() => {
        navigate('/login')
      })
    }
  }, [searchParams, navigate, setAuth, checkAuth])

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
        <p className="mt-4 text-gray-600">Авторизация...</p>
      </div>
    </div>
  )
}
