import TrendingSection from "./TrendingSection";
import MainNewsSection from "./MainNewsSection";
import AdvertorialSection from "./AdvertorialSection";
import VideoSection from "./VideoSection";
import GoldNewsSection from "./GoldNewsSection";
import VideoNewsGrid from "./VideoNewsGrid";
import CategoryNewsSection from "./CategoryNewsSection";
import PhotoChoiceSection from "./PhotoChoiceSection";
import SectionCategory from "./SectionCategory";
import VideoGrid2 from "./VideoGrid2";
import HeadlineBanner from "./HeadlineBanner";

function HomePage() {
  return (
    <div>
      <TrendingSection />
      <HeadlineBanner />
      <MainNewsSection />
      <AdvertorialSection />
      <VideoSection />
      <GoldNewsSection />
      <VideoNewsGrid />
      <CategoryNewsSection />
      <PhotoChoiceSection />
      <SectionCategory />
      <GoldNewsSection />
      <VideoGrid2 />
    </div>
  );
}

export default HomePage;
