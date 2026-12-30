import { useEffect, useState } from 'react'
import { online_order_active, order_url, order_button_msg } from '../data/menu.js'

/**
 * Shared "Order Now" button used everywhere (Nav, Hero, Order section).
 *
 * - online_order_active === true  -> renders a real link to the ordering page
 * - online_order_active === false -> opens a dialog with the order_button_msg text
 */
export default function OrderButton({ className = 'btn btn-pink', children }) {
  const [open, setOpen] = useState(false)

  // close the dialog with Escape
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  if (online_order_active) {
    return (
      <a href={order_url} className={className}>
        {children}
      </a>
    )
  }

  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)}>
        {children}
      </button>

      {open && (
        <div
          className="order-dialog-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="order-dialog-title"
          onClick={() => setOpen(false)}
        >
          <div className="order-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="order-dialog-awning" aria-hidden="true" />
            <h3 id="order-dialog-title">Hold Up!</h3>
            <div className="order-dialog-msg">
              {order_button_msg.map((line, i) => (
                <span key={i}>
                  {line}
                  {i < order_button_msg.length - 1 && (
                    <br />
                  )}
                </span>
              ))}
            </div>
            <button
              type="button"
              className="btn btn-yellow order-dialog-dismiss"
              onClick={() => setOpen(false)}
              autoFocus
            >
              Got It!
            </button>
          </div>
        </div>
      )}
    </>
  )
}