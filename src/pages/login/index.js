import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import './login.css';
import { useNavigate } from 'react-router-dom';
import Alert from 'react-bootstrap/Alert';
import { useState } from 'react';
import axios from "axios";

function Login(){
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [logged, setLogged] = useState(false);


    const verfifyLogin = async () => {
        const response = await axios.post(
            "http://localhost:3000/login",
            { email, senha } 
            
        );
        response.data ? navigate('/home') : setLogged(true);
    }
    
    return(
        <div className='Content'>    
            <Form classname = 'Login'>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                    <Form.Label>Email</Form.Label>
                    <Form.Control onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Digite seu email" />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formBasicPassword">
                    <Form.Label>Senha</Form.Label>
                    <Form.Control onChange={(e) => setSenha(e.target.value)} type="password" placeholder="Digite sua senha" />
                </Form.Group>
                <Button onClick={() => verfifyLogin()} variant="primary">
                    Entrar
                </Button>
                {logged &&   
                    <Alert className='Alert'variant='danger'>
                    Email ou senha incorretos!
                    </Alert>
                }
            </Form>

        </div>
    );
}
export default Login;