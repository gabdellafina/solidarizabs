import { useEffect, useState } from 'react'
import * as authService from '../../services/authService'
import { formatDate } from '../../utils/formatters'
import Badge from '../../components/ui/Badge'

const tipoBadge = {
  admin: 'bg-purple-100 text-purple-700 border-purple-200',
  ong: 'bg-blue-100 text-blue-700 border-blue-200',
  doador: 'bg-gray-100 text-gray-700 border-gray-200',
}

export default function AdminUsuarios() {
  const [users, setUsers] = useState([])

  useEffect(() => {
    authService.getUsers().then(setUsers)
  }, [])

  return (
    <div>
      <h2 className="font-bold text-gray-900 mb-4">Usuários ({users.length})</h2>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-left py-2 font-semibold text-gray-500 text-xs">Nome</th>
              <th className="text-left py-2 font-semibold text-gray-500 text-xs">Email</th>
              <th className="text-left py-2 font-semibold text-gray-500 text-xs">Tipo</th>
              <th className="text-left py-2 font-semibold text-gray-500 text-xs">Desde</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-b border-gray-50 hover:bg-gray-50">
                <td className="py-3 font-medium text-gray-900">{u.nome}</td>
                <td className="py-3 text-gray-600">{u.email}</td>
                <td className="py-3">
                  <Badge className={tipoBadge[u.tipo]}>{u.tipo}</Badge>
                </td>
                <td className="py-3 text-gray-500 text-xs">{formatDate(u.criadoEm)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
