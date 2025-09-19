import React, { useState } from 'react'
import { useClub } from '../../contexts/ClubContext'
import Navbar from '../../components/Navbar'
import { Plus, FileText, Download, Upload, Calendar, Trash2 } from 'lucide-react'
import { format } from 'date-fns'

const ManageDocuments = () => {
  const { documents, addDocument } = useClub()
  const [showUploadForm, setShowUploadForm] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    fileUrl: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // In production, this would handle file upload to cloud storage
    addDocument({
      ...formData,
      fileUrl: `/documents/${formData.title.toLowerCase().replace(/\s+/g, '-')}.pdf`
    })
    
    setFormData({
      title: '',
      description: '',
      fileUrl: ''
    })
    setShowUploadForm(false)
  }

  const handleCancel = () => {
    setShowUploadForm(false)
    setFormData({
      title: '',
      description: '',
      fileUrl: ''
    })
  }

  const handleDownload = (document) => {
    // In production, this would download the actual file
    alert(`Downloading: ${document.title}`)
  }

  const handleDelete = (documentId) => {
    if (confirm('Are you sure you want to delete this document?')) {
      // In production, this would delete the document
      console.log('Deleting document:', documentId)
    }
  }

  const documentCategories = [
    { id: 'rules', name: 'Club Rules & Regulations', count: documents.filter(d => d.title.toLowerCase().includes('rule')).length },
    { id: 'training', name: 'Training Materials', count: documents.filter(d => d.title.toLowerCase().includes('training')).length },
    { id: 'forms', name: 'Forms & Applications', count: documents.filter(d => d.title.toLowerCase().includes('form')).length },
    { id: 'policies', name: 'Policies & Procedures', count: documents.filter(d => d.title.toLowerCase().includes('policy')).length }
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="py-8">
        <div className="max-w-6xl mx-auto px-5">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Manage Documents</h1>
              <p className="text-gray-600">Upload and manage club documents and files</p>
            </div>
            <button
              onClick={() => setShowUploadForm(true)}
              className="btn-primary flex items-center"
            >
              <Upload size={20} className="mr-2" />
              Upload Document
            </button>
          </div>

          {/* Document Categories */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {documentCategories.map((category) => (
              <div key={category.id} className="card text-center">
                <div className="bg-primary rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3">
                  <FileText className="text-white" size={20} />
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">{category.name}</h3>
                <p className="text-2xl font-bold text-primary">{category.count}</p>
              </div>
            ))}
          </div>

          {/* Upload Form */}
          {showUploadForm && (
            <div className="card mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Upload New Document</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                    Document Title *
                  </label>
                  <input
                    type="text"
                    id="title"
                    name="title"
                    required
                    value={formData.title}
                    onChange={handleChange}
                    className="input"
                    placeholder="Club Safety Guidelines"
                  />
                </div>

                <div>
                  <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    rows={3}
                    value={formData.description}
                    onChange={handleChange}
                    className="input resize-none"
                    placeholder="Brief description of the document..."
                  />
                </div>

                <div>
                  <label htmlFor="file" className="block text-sm font-medium text-gray-700 mb-2">
                    File Upload *
                  </label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <Upload size={48} className="mx-auto text-gray-400 mb-4" />
                    <p className="text-gray-600 mb-2">Click to upload or drag and drop</p>
                    <p className="text-sm text-gray-500">PDF, DOC, DOCX up to 10MB</p>
                    <input
                      type="file"
                      id="file"
                      name="file"
                      accept=".pdf,.doc,.docx"
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => document.getElementById('file').click()}
                      className="mt-4 btn-outline"
                    >
                      Choose File
                    </button>
                  </div>
                </div>

                <div className="flex space-x-4">
                  <button type="submit" className="btn-primary">
                    Upload Document
                  </button>
                  <button
                    type="button"
                    onClick={handleCancel}
                    className="btn-secondary"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Documents List */}
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">All Documents</h2>
            
            <div className="space-y-4">
              {documents.length > 0 ? (
                documents.map((document) => (
                  <div key={document.documentId} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow duration-200">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-4 flex-1">
                        <div className="bg-blue-100 rounded-lg p-3">
                          <FileText className="text-blue-600" size={24} />
                        </div>
                        
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-gray-900 mb-1">{document.title}</h3>
                          <p className="text-gray-600 text-sm mb-2">{document.description}</p>
                          <div className="flex items-center text-sm text-gray-500">
                            <Calendar size={14} className="mr-1" />
                            <span>Uploaded: {format(new Date(document.uploadedDate), 'MMM dd, yyyy')}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2 ml-4">
                        <button
                          onClick={() => handleDownload(document)}
                          className="p-2 text-gray-600 hover:text-primary hover:bg-gray-100 rounded-md transition-colors duration-200"
                          title="Download document"
                        >
                          <Download size={20} />
                        </button>
                        <button
                          onClick={() => handleDelete(document.documentId)}
                          className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors duration-200"
                          title="Delete document"
                        >
                          <Trash2 size={20} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-12">
                  <FileText size={48} className="mx-auto text-gray-400 mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">No documents yet</h3>
                  <p className="text-gray-600 mb-4">Upload your first document to get started</p>
                  <button
                    onClick={() => setShowUploadForm(true)}
                    className="btn-primary"
                  >
                    Upload Document
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ManageDocuments