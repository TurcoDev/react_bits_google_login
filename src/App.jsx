import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google';
import DarkVeil from './DarkVeil';
import './App.css'

function App() {
  const handleLoginSuccess = (credentialResponse) => {
    console.log('Google Credential:', credentialResponse);
    // Aquí puedes enviar el token a tu backend o guardar el usuario
  };

  return (
    <GoogleOAuthProvider clientId={import.meta.env.VITE_CLIENT_ID}>
      <div style={{ width: '100%', height: '700px', position: 'relative' }}>
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', zIndex: 1, color: 'white', textAlign: 'center', marginTop: '20px' }}>
          <p>Click on the Vite and React logos to learn more</p>
          <div style={{ marginTop: '30px' }}>
            <GoogleLogin
              onSuccess={handleLoginSuccess}
              onError={() => console.log('Login Failed')}
            />
          </div>
        </div>
        <DarkVeil 
          hueShift={0}
          noiseIntensity={0}
          scanlineIntensity={0}
          speed={1}
          scanlineFrequency={0}
          warpAmount={0}
          resolutionScale={1}
        />
      </div>
    </GoogleOAuthProvider>
  )
}

export default App
