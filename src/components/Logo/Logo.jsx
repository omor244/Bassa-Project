
import { Link } from 'react-router';

const Logo = () => {
    return (
        <div>
            <Link to="/" className="flex items-center space-x-2">
                <img
                    src="https://i.ibb.co.com/3YMDXdWm/bassa-logo-3.png" 
                    alt="BASA Logo"
                    className="h-12 w-auto object-contain"
                />
            </Link>
        </div>
    );
};

export default Logo;