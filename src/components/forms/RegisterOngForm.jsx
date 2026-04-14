import { useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from 'react-router-dom'
import { Upload, ImageIcon } from 'lucide-react'
import toast from 'react-hot-toast'
import { ongStep1Schema, ongStep2Schema, ongStep3Schema } from '../../schemas/registerOngSchema'
import { useAuth } from '../../hooks/useAuth'
import { useOngStore } from '../../store/ongStore'
import { CIDADES, CATEGORIAS, PIX_TIPOS } from '../../utils/constants'
import { formatPhone, formatCNPJ, generateOngPhoto } from '../../utils/formatters'
import Input from '../ui/Input'
import Select from '../ui/Select'
import Textarea from '../ui/Textarea'
import Button from '../ui/Button'

const schemas = [ongStep1Schema, ongStep2Schema, ongStep3Schema]

export default function RegisterOngForm() {
  const [step, setStep] = useState(0)
  const [allData, setAllData] = useState({})
  const [fotoPreview, setFotoPreview] = useState(null)
  const [fotoFile, setFotoFile] = useState(null)
  const { register: registerUser, isLoading } = useAuth()
  const createOng = useOngStore((s) => s.createOng)
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(schemas[step]),
    defaultValues: step === 2 ? { termos: false } : {},
  })

  const handleFotoChange = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      setFotoFile(file)
      const reader = new FileReader()
      reader.onloadend = () => setFotoPreview(reader.result)
      reader.readAsDataURL(file)
    }
  }

  const onSubmit = async (data) => {
    const merged = { ...allData, ...data }

    if (step < 2) {
      setAllData(merged)
      setStep(step + 1)
      reset()
    } else {
      // Última etapa
      const result = await registerUser(
        { responsavel: merged.responsavel, emailInst: merged.emailInst, senha: merged.senha },
        'ong'
      )

      if (result.success) {
        // Em produção, fotoFile seria enviada via FormData para a API
        // Por enquanto, usamos a preview local ou geramos uma aleatória
        const fotoUrl = fotoPreview || generateOngPhoto(result.user.id)

        await createOng({
          userId: result.user.id,
          nome: merged.nomeOng,
          descricao: merged.descricao,
          categoria: merged.tipoCausa,
          cidade: merged.cidade,
          endereco: merged.endereco,
          cnpj: merged.cnpj,
          pixChave: merged.pixChave,
          pixTipo: merged.pixTipo,
          email: merged.emailInst,
          telefone: merged.telefone,
          instagram: '',
          foto: fotoUrl,
        })

        toast.success('ONG cadastrada! Aguarde aprovação do administrador.')
        navigate('/ong/dashboard')
      } else {
        toast.error(result.error)
      }
    }
  }

  const goBack = () => {
    if (step > 0) {
      setStep(step - 1)
      reset()
    }
  }

  return (
    <div>
      {/* Progress */}
      <div className="mb-5">
        <p className="text-xs text-gray-500 mb-2">Etapa {step + 1} de 3</p>
        <div className="w-full bg-gray-200 rounded-full h-1.5">
          <div
            className="h-full bg-[#4C8BF5] rounded-full transition-all duration-300"
            style={{ width: `${((step + 1) / 3) * 100}%` }}
          />
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        {/* ETAPA 1 */}
        {step === 0 && (
          <>
            <Input
              label="Nome da ONG *"
              placeholder="Ex: ONG Patinhas que Brilham"
              {...register('nomeOng')}
              error={errors.nomeOng?.message}
            />
            <Input
              label="Nome do Responsável *"
              placeholder="Nome e sobrenome"
              {...register('responsavel')}
              error={errors.responsavel?.message}
            />
            <div className="grid grid-cols-2 gap-3">
              <Input
                label="E-mail institucional *"
                type="email"
                placeholder="contato@ong.com"
                {...register('emailInst')}
                error={errors.emailInst?.message}
              />
              {/* Telefone com auto-formatação */}
              <Controller
                name="telefone"
                control={control}
                defaultValue=""
                render={({ field }) => (
                  <Input
                    label="Telefone/WhatsApp *"
                    placeholder="(13)99999-9999"
                    value={field.value}
                    onChange={(e) => field.onChange(formatPhone(e.target.value))}
                    error={errors.telefone?.message}
                  />
                )}
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Select label="Cidade *" {...register('cidade')} error={errors.cidade?.message}>
                <option value="">Selecione</option>
                {CIDADES.map((c) => <option key={c} value={c}>{c}</option>)}
              </Select>
              <Select label="Tipo de causa *" {...register('tipoCausa')} error={errors.tipoCausa?.message}>
                <option value="">Selecione</option>
                {CATEGORIAS.map((c) => <option key={c.nome} value={c.nome}>{c.nome}</option>)}
              </Select>
            </div>
          </>
        )}

        {/* ETAPA 2 */}
        {step === 1 && (
          <>
            {/* CNPJ com auto-formatação */}
            <Controller
              name="cnpj"
              control={control}
              defaultValue=""
              render={({ field }) => (
                <Input
                  label="CNPJ *"
                  placeholder="00.000.000/0001-00"
                  value={field.value}
                  onChange={(e) => field.onChange(formatCNPJ(e.target.value))}
                  error={errors.cnpj?.message}
                />
              )}
            />
            <Input
              label="Endereço completo *"
              placeholder="Rua, número, bairro"
              {...register('endereco')}
              error={errors.endereco?.message}
            />
            <Textarea
              label="Descrição da ONG *"
              placeholder="Descreva a missão e atividades da sua ONG (mín. 20 caracteres)..."
              {...register('descricao')}
              error={errors.descricao?.message}
            />
          </>
        )}

        {/* ETAPA 3 */}
        {step === 2 && (
          <>
            <h3 className="font-bold text-sm text-gray-900 mb-2">Chave Pix</h3>
            <div className="grid grid-cols-2 gap-3">
              <Select label="Tipo *" {...register('pixTipo')} error={errors.pixTipo?.message}>
                <option value="">Selecione</option>
                {PIX_TIPOS.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
              </Select>
              <Input
                label="Chave *"
                placeholder="Sua chave Pix"
                {...register('pixChave')}
                error={errors.pixChave?.message}
              />
            </div>
            <Input
              label="Senha de acesso *"
              type="password"
              placeholder="Mínimo 8 caracteres"
              {...register('senha')}
              error={errors.senha?.message}
            />
            <Input
              label="Data de criação da ONG *"
              type="date"
              {...register('dataCriacao')}
              error={errors.dataCriacao?.message}
            />

            {/* Upload de foto */}
            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-700 mb-1">Foto de perfil da ONG</label>
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-xl border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden bg-gray-50">
                  {fotoPreview ? (
                    <img src={fotoPreview} alt="Preview" className="w-full h-full object-cover" />
                  ) : (
                    <ImageIcon size={24} className="text-gray-400" />
                  )}
                </div>
                <label className="cursor-pointer px-4 py-2 bg-gray-100 text-gray-700 text-xs font-bold rounded-xl hover:bg-gray-200 transition-colors flex items-center gap-2">
                  <Upload size={14} />
                  {fotoPreview ? 'Trocar foto' : 'Escolher foto'}
                  <input type="file" accept="image/*" onChange={handleFotoChange} className="hidden" />
                </label>
              </div>
              <p className="text-[10px] text-gray-400 mt-1">JPG, PNG ou WebP. Será exibida no card da ONG.</p>
            </div>

            <label className="flex items-center gap-2 text-xs text-gray-600 mb-2 cursor-pointer">
              <input type="checkbox" {...register('termos')} className="rounded border-gray-300 accent-[#4C8BF5]" />
              Concordo com os Termos e Condições *
            </label>
            {errors.termos && <p className="text-red-500 text-xs mb-2">{errors.termos.message}</p>}

            <label className="flex items-center gap-2 text-xs text-gray-600 mb-4 cursor-pointer">
              <input type="checkbox" className="rounded border-gray-300 accent-[#4C8BF5]" />
              Quero receber novidades
            </label>
          </>
        )}

        {/* Botões */}
        <div className="flex gap-3 mt-4">
          {step > 0 && (
            <Button type="button" variant="outline" onClick={goBack} className="flex-1">
              Voltar
            </Button>
          )}
          <Button type="submit" loading={isLoading} className="flex-1">
            {step < 2 ? 'Continuar' : 'Cadastrar'}
          </Button>
        </div>
      </form>
    </div>
  )
}
