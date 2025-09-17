'use client'

export default function Home() {
  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#000000',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 20px',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      <h1 style={{
        color: '#FFFFFF',
        fontSize: '32px',
        fontWeight: '700',
        textAlign: 'center',
        marginBottom: '8px'
      }}>
        SoulTracker Analytics
      </h1>
      
      <p style={{
        color: '#888888',
        fontSize: '18px',
        textAlign: 'center',
        marginBottom: '80px'
      }}>
        Panel del Administrador
      </p>
      
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
        width: '100%',
        maxWidth: '320px'
      }}>
        <a 
          href="/dashboard"
          style={{
            backgroundColor: '#6366F1',
            color: '#FFFFFF',
            padding: '18px 24px',
            borderRadius: '12px',
            textDecoration: 'none',
            textAlign: 'center',
            fontSize: '18px',
            fontWeight: '600'
          }}
        >
          Ir al Dashboard
        </a>
        
        <a 
          href="/upload"
          style={{
            backgroundColor: 'transparent',
            color: '#6366F1',
            padding: '18px 24px',
            borderRadius: '12px',
            textDecoration: 'none',
            textAlign: 'center',
            fontSize: '18px',
            fontWeight: '600',
            border: '2px solid #6366F1'
          }}
        >
          Cargar Reporte
        </a>
      </div>
    </div>
  )
}
EOF}
cd ~/Desktop/soultracker-pro && cat << 'EOF' > app/page.js
'use client'

export default function Home() {
  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#000000',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 20px',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      <h1 style={{
        color: '#FFFFFF',
        fontSize: '32px',
        fontWeight: '700',
        textAlign: 'center',
        marginBottom: '8px'
      }}>
        SoulTracker Analytics
      </h1>
      
      <p style={{
        color: '#888888',
        fontSize: '18px',
        textAlign: 'center',
        marginBottom: '80px'
      }}>
        Panel del Administrador
      </p>
      
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
        width: '100%',
        maxWidth: '320px'
      }}>
        <a 
          href="/dashboard"
          style={{
            backgroundColor: '#6366F1',
            color: '#FFFFFF',
            padding: '18px 24px',
            borderRadius: '12px',
            textDecoration: 'none',
            textAlign: 'center',
            fontSize: '18px',
            fontWeight: '600'
          }}
        >
          Ir al Dashboard
        </a>
        
        <a 
          href="/upload"
          style={{
            backgroundColor: 'transparent',
            color: '#6366F1',
            padding: '18px 24px',
            borderRadius: '12px',
            textDecoration: 'none',
            textAlign: 'center',
            fontSize: '18px',
            fontWeight: '600',
            border: '2px solid #6366F1'
          }}
        >
          Cargar Reporte
        </a>
      </div>
    </div>
  )
}
