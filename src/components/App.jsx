import { useProgress } from "@react-three/drei";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import "./App.css";
import IdCard from "./IdCard.jsx";
import Menu from "./menu/Menu.jsx";
import Playlist from "./menu/Playlist.jsx";
import Overlay from "./Overlay.jsx";
import Scene from "./scene/Scene.jsx";
import { useAppStateContext } from "../contexts/AppStateContext.jsx";
import { useConfigContext } from "../contexts/ConfigContext.jsx";
import { useI18nContext } from "../contexts/I18nContext.jsx";
import { useLanguageColorsContext } from "../contexts/LanguageColorsContext.jsx";
import { useLanguageSelectionContext } from "../contexts/LanguageSelectionContext.jsx";
import { usePlaylistContext } from "../contexts/PlaylistContext.jsx";
import { useMediaQuery } from "../hooks/useMediaQuery.js";

function App() {
  const { active: isAssetLoading } = useProgress();
  const { isRtl, t } = useI18nContext();
  const { isLoading, data, filters, setFilters, handleCameraFocus } =
    useAppStateContext();

  const isMobile = useMediaQuery();
  const { config, updateConfigValue } = useConfigContext();
  const { selectedLanguage } = useLanguageSelectionContext();
  const { pausePlaylist } = usePlaylistContext();
  const { isIdCardVisible, isMenuExpanded, isBlackboard, labelSize } = config;
  const { sampleUrl, sub } = data?.languages[selectedLanguage] || {};

  const { languageColors } = useLanguageColorsContext();

  useEffect(() => {
    document.documentElement.style.setProperty("--label-size-scale", labelSize);
  }, [labelSize]);

  const isStanisavMini = isMobile && !!selectedLanguage && isMenuExpanded;
  const shouldShowLoader = isLoading || isAssetLoading;

  return (
    <div
      className={`app-container${isRtl ? " rtl" : ""} ${shouldShowLoader ? "loading" : ""} ${isMenuExpanded ? "menu-expanded" : ""}`}
    >
      <Menu
        config={config}
        onControlChange={updateConfigValue}
        data={data}
        isLoading={isLoading}
        onCameraFocus={handleCameraFocus}
        isExpanded={isMenuExpanded}
        onToggleMenu={() =>
          updateConfigValue("global.isMenuExpanded", !isMenuExpanded)
        }
        onToggleBlackboard={() =>
          updateConfigValue("isBlackboard", !isBlackboard)
        }
        filters={filters}
        onFiltersChange={setFilters}
        languageColors={languageColors}
      />

      <div className="scene-area">
        {!isStanisavMini && <Scene />}

        {!selectedLanguage && (
          <div className="scene-playlist-bottom">
            <Playlist />
          </div>
        )}

        {selectedLanguage && (
          <IdCard
            isVisible={isIdCardVisible}
            languageCode={selectedLanguage}
            language={data?.languages[selectedLanguage]}
            sampleUrl={sampleUrl}
            onSourceVideoClick={pausePlaylist}
            onToggleSubtitle={(nextValue) =>
              updateConfigValue("global.isIdCardVisible", nextValue)
            }
            sub={sub}
            languageColor={languageColors[selectedLanguage]}
          />
        )}

        {!selectedLanguage && (
          <Link className="article-link" to={`article`}>
            {t(`whoIsStanisav`)}
          </Link>
        )}
      </div>
      {shouldShowLoader && <Overlay />}
    </div>
  );
}

export default App;
