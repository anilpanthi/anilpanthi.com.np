
import Nav from '@/components/Ui/Header/Nav/Nav';
import pageStyle from './page.module.css';
import Header from "@/components/Ui/Header/Header";
import Hero from '@/components/Hero/Hero';

export default function Home() {
  return (
    <div className="pageGrid">
      <Header className='fullwidthsubgrid'>
        <Nav />
      </Header>
      <main className={`fullwidthsubgrid ${pageStyle.main}`}>
        <Hero/>
     </main>
    </div>

  );
}
