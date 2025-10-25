import SolarSystem from '../../components/SolarSystem/SolarSystem';
import { useSolarSystem } from '../../hooks/useSolarSystem';
import styles from './Home.module.css';

const Home: React.FC = () => {
    const { celestialBodies, selectedBody, handleBodyClick, loading } = useSolarSystem();

    return (
        <div className={styles.home}>
            <main className={styles.main}>
                <SolarSystem
                    bodies={celestialBodies}
                    onBodyClick={handleBodyClick}
                    selectedBody={selectedBody}
                    loading={loading}
                />
            </main>
        </div>
    );
};

export default Home;