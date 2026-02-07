import '../assets/css/todolist.css';
import avatar from '../assets/images/profile.jpeg';
import Button from './Button';

const ProfileCard = ({ isDarkMode, setIsDarkMode }) => {
  return (
    <div className="card profile-section">
      <div className="profile-header">
        <img src={avatar} alt="Avatar" className="avatar" />
        <div>
          <h2 id="name-display">Dhiyafiika Sidqi Fathihafiza</h2>
          <p className="role">Frontend Developer</p>
        </div>
      </div>

      <p className="bio">
           Get to know me! I’m a first-semester Accounting major at the Faculty Ecomics and Business for
           Informatics and Mathematics—I really enjoy the logic behind numbers and tech! When I’m not 
           hitting the books, I’m usually diving into Rock, Metal, or Britpop; I can't get enough of Oasis, 
           A7X, and Guns N' Roses. I also love getting lost in books and manhwa, or watching Anime and intense 
           Horror, Action, or Thriller movies. Do we have any favorites in common? Let’s connect and share some recommendations—feel
           free to contact me on Instagram: @fikalup"
      </p>

      <Button 
        variant="secondary" 
        onClick={() => setIsDarkMode(!isDarkMode)}
      >
        {isDarkMode ? '☀ Light Mode' : '🌙 Dark Mode'}
      </Button>
    </div>
  );
};

export default ProfileCard;
