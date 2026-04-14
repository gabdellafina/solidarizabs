import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { useAuth } from '../../hooks/useAuth'
import { useOngs } from '../../hooks/useOngs'
import { CIDADES, CATEGORIAS } from '../../utils/constants'
import Input from '../../components/ui/Input'
import Select from '../../components/ui/Select'
import Textarea from '../../components/ui/Textarea'
import Button from '../../components/ui/Button'

export default function OngPerfil() {
  const { user } = useAuth()
  const { getByUserId, updateOng } = useOngs()
  const myOng = getByUserId(user?.id)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: myOng
      ? {
          nome: myOng.nome,
          descricao: myOng.descricao,
          categoria: myOng.categoria,
          cidade: myOng.cidade,
          endereco: myOng.endereco,
          email: myOng.email,
          telefone: myOng.telefone,
          instagram: myOng.instagram,
          pixChave: myOng.pixChave,
        }
      : {},
  })

  const onSubmit = async (data) => {
    if (!myOng) return
    try {
      await updateOng(myOng.id, data)
      toast.success('Perfil atualizado!')
    } catch {
      toast.error('Erro ao atualizar perfil.')
    }
  }

  if (!myOng) return <p className="text-gray-400 text-sm">ONG não encontrada.</p>

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6">
      <h2 className="font-bold text-gray-900 mb-4">Editar Perfil</h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid md:grid-cols-2 gap-3">
          <Input label="Nome da ONG" {...register('nome')} error={errors.nome?.message} />
          <Select label="Categoria" {...register('categoria')}>
            {CATEGORIAS.map((c) => (
              <option key={c.nome} value={c.nome}>{c.nome}</option>
            ))}
          </Select>
        </div>

        <Textarea label="Descrição" rows={4} {...register('descricao')} error={errors.descricao?.message} />

        <div className="grid md:grid-cols-2 gap-3">
          <Select label="Cidade" {...register('cidade')}>
            {CIDADES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </Select>
          <Input label="Endereço" {...register('endereco')} />
        </div>

        <div className="grid md:grid-cols-3 gap-3">
          <Input label="E-mail" type="email" {...register('email')} />
          <Input label="Telefone" {...register('telefone')} />
          <Input label="Instagram" {...register('instagram')} placeholder="@suaong" />
        </div>

        <Input label="Chave Pix" {...register('pixChave')} />

        <Button type="submit" loading={isSubmitting} className="mt-2">
          Salvar alterações
        </Button>
      </form>
    </div>
  )
}
