import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Plus, Edit3 } from 'lucide-react'
import toast from 'react-hot-toast'
import { campanhaSchema } from '../../schemas/campanhaSchema'
import { useCampanhaStore } from '../../store/campanhaStore'
import Input from '../ui/Input'
import Textarea from '../ui/Textarea'
import Button from '../ui/Button'

export default function CampanhaForm({ ongId, editData, onDone }) {
  const { create, update } = useCampanhaStore()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(campanhaSchema),
    defaultValues: editData
      ? { titulo: editData.titulo, descricao: editData.descricao, meta: editData.meta }
      : {},
  })

  useEffect(() => {
    if (editData) {
      reset({ titulo: editData.titulo, descricao: editData.descricao, meta: editData.meta })
    } else {
      reset({ titulo: '', descricao: '', meta: '' })
    }
  }, [editData, reset])

  const onSubmit = async (data) => {
    try {
      if (editData) {
        await update(editData.id, data)
        toast.success('Campanha atualizada!')
      } else {
        await create({ ...data, ongId })
        toast.success('Campanha criada!')
      }
      reset({ titulo: '', descricao: '', meta: '' })
      onDone?.()
    } catch {
      toast.error('Erro ao salvar campanha.')
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="grid md:grid-cols-2 gap-3">
        <Input
          label="Título"
          placeholder="Ex: Castração solidária"
          {...register('titulo')}
          error={errors.titulo?.message}
        />
        <Input
          label="Meta (R$)"
          type="number"
          step="0.01"
          placeholder="5000"
          {...register('meta')}
          error={errors.meta?.message}
        />
      </div>
      <Textarea
        label="Descrição"
        placeholder="Descreva o objetivo da campanha..."
        rows={3}
        {...register('descricao')}
        error={errors.descricao?.message}
      />
      <div className="flex gap-2">
        <Button type="submit" loading={isSubmitting}>
          {editData ? <><Edit3 size={14} /> Atualizar</> : <><Plus size={14} /> Criar campanha</>}
        </Button>
        {editData && (
          <Button type="button" variant="ghost" onClick={onDone}>
            Cancelar
          </Button>
        )}
      </div>
    </form>
  )
}
