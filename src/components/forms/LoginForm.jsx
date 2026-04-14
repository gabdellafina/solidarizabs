import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { loginSchema } from '../../schemas/loginSchema'
import { useAuth } from '../../hooks/useAuth'
import { useUiStore } from '../../store/uiStore'
import Input from '../ui/Input'
import Button from '../ui/Button'

export default function LoginForm() {
  const { login, isLoading } = useAuth()
  const closeAll = useUiStore((s) => s.closeAll)
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
  })

  const onSubmit = async (data) => {
    const result = await login(data.email, data.senha)
    if (result.success) {
      toast.success('Bem-vindo!')
      closeAll()
      // Redireciona conforme tipo (o header já lida com isso)
    } else {
      toast.error(result.error)
    }
  }

  return (
    <div className="animate-fade-in">
      <h3 className="font-bold text-gray-900 mb-3">Entrar</h3>

      <form onSubmit={handleSubmit(onSubmit)}>
        <Input
          label="E-mail"
          type="email"
          placeholder="seu@email.com"
          {...register('email')}
          error={errors.email?.message}
        />
        <Input
          label="Senha"
          type="password"
          placeholder="••••••••"
          {...register('senha')}
          error={errors.senha?.message}
        />

        <Button type="submit" loading={isLoading} className="w-full">
          Entrar
        </Button>
      </form>

      <p className="text-center text-xs text-gray-500 mt-3">
        Não tem conta?{' '}
        <button
          onClick={() => {
            closeAll()
            navigate('/cadastro')
          }}
          className="text-[#4C8BF5] font-semibold hover:underline"
        >
          Criar conta
        </button>
      </p>

      {/* Credenciais demo */}
      <div className="mt-3 pt-3 border-t border-gray-100 text-[10px] text-gray-400 space-y-0.5">
        <p>Admin: admin@solidarizabs.com / admin123</p>
        <p>ONG: angela@patinhas.com / ong12345</p>
        <p>Doador: joao@email.com / user1234</p>
      </div>
    </div>
  )
}
