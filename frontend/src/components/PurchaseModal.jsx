import { motion, AnimatePresence } from 'framer-motion'
import './PurchaseModal.css'

export default function PurchaseModal({ dataset, onConfirm, onClose }) {
  if (!dataset) return null

  return (
    <AnimatePresence>
      <motion.div
        className="modal-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="modal-content glass-card"
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          transition={{ type: 'spring', damping: 20 }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="modal-header">
            <h3>Confirm Purchase</h3>
            <button className="modal-close" onClick={onClose}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="modal-body">
            <div className="purchase-dataset-info">
              <h4>{dataset.title}</h4>
              <p>{dataset.description}</p>
            </div>

            <div className="purchase-details">
              <div className="purchase-row">
                <span>Dataset Price</span>
                <span className="purchase-amount">{dataset.price} XLM</span>
              </div>
              <div className="purchase-row">
                <span>Network Fee</span>
                <span className="purchase-amount">~0.01 XLM</span>
              </div>
              <div className="purchase-row purchase-total">
                <span>Total</span>
                <span className="purchase-amount gradient-text">{(dataset.price + 0.01).toFixed(2)} XLM</span>
              </div>
            </div>

            <div className="purchase-info-note">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 16v-4M12 8h.01" />
              </svg>
              <span>Payment will be processed via the Stellar network. Access will be granted after transaction confirmation.</span>
            </div>
          </div>

          <div className="modal-actions">
            <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button className="btn btn-primary" onClick={() => onConfirm(dataset)}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2v20M2 12h20" />
              </svg>
              Confirm & Pay
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
