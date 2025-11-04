import { useState, useEffect } from 'react';
import api from './api/api';
import { login, getCurrentUser } from './api/auth/auth';

function App() {
  const [user, setuser] = useState(null);
  useEffect(() => {
    const currentUser =  async () => {
      const user =  await getCurrentUser();
      
      setuser(user.data)
    } 
    currentUser();
  }, []);
  

  return (
    <div>
      <h1>Hello World</h1>
    </div>
  )
}

export default App
