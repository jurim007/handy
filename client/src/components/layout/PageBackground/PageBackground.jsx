// components/layout/PageBackground/PageBackground.jsx
import './PageBackground.css';
import Town from '../../../assets/images/town.svg';

const PageBackground = () => (
    <div className="page-background">
        <div className="background-sun" />
        <img className="background-town" src={Town} alt="" />
    </div>
);

export default PageBackground;
