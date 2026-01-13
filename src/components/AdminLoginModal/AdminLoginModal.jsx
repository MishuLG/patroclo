import React, { useState } from 'react'
import {
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CModalFooter,
  CButton,
  CFormInput,
  CAlert,
} from '@coreui/react'

const AdminLoginModal = ({ visible, onClose, onSuccess }) => {
  const [cedula, setCedula] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(false)

  const handleSubmit = () => {
    // Validación simple (mantener la lógica previa)
    if (cedula === 'V-12345678' && password === 'admin2026') {
      setError(false)
      setCedula('')
      setPassword('')
      if (onSuccess) onSuccess()
    } else {
      setError(true)
      setTimeout(() => setError(false), 3000)
    }
  }

  return (
    <CModal visible={visible} onClose={onClose} className="admin-modal" alignment="center">
      <CModalHeader className="border-0">
        <CModalTitle className="text-white">🛡️ Identificación Administrador</CModalTitle>
      </CModalHeader>
      <CModalBody>
        {error && <CAlert color="danger" className="py-2 small text-center">Credenciales de seguridad incorrectas</CAlert>}

        <div className="mb-3">
          <label className="label-resaltado">Cédula</label>
          <CFormInput
            className="custom-input"
            placeholder="V-00000000"
            value={cedula}
            onChange={(e) => setCedula(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="label-resaltado">Clave Maestra</label>
          <CFormInput
            type="password"
            className="custom-input"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
      </CModalBody>
      <CModalFooter className="border-0">
        <CButton color="link" className="text-white text-decoration-none" onClick={onClose}>
          Cancelar
        </CButton>
        <CButton color="warning" className="fw-bold" onClick={handleSubmit}>
          INGRESAR
        </CButton>
      </CModalFooter>
    </CModal>
  )
}

export default AdminLoginModal
