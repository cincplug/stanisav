import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import Markdown from "react-markdown";
import { useI18nContext } from "../../contexts/I18nContext";
import "../../index.css";
import "./Article.css";
import { HomeIcon } from "../../components/Icons";
import MiniStanisav from "../../components/MiniStanisav";

const aboutArticles = import.meta.glob("../../i18n/about/*.md", {
  eager: true,
  query: "?raw",
  import: "default",
});

const ArticleImage = ({ src, alt, ...props }) => (
  <img src={src?.replace(/^public\//, "/")} alt={alt} {...props} />
);

const Article = () => {
  // URL slug (e.g. "nl"), used only to build the back-to-main-page link
  const { locale: urlLocale } = useParams();
  // ISO 639-3 code (e.g. "nld"), used for the article and Stanisav.
  const { locale } = useI18nContext();
  const article =
    aboutArticles[`../../i18n/about/${locale}.md`] ||
    aboutArticles["../../i18n/about/eng.md"];

  useEffect(() => {
    document.body.classList.add("article-body");
    return () => {
      document.body.classList.remove("article-body");
    };
  }, []);

  return (
    <>
      <div className="home-link-wrapper">
        <MiniStanisav
          languageCode={locale}
          position={[0, 0, 102]}
          customSpinSpeed={0}
        />
        <Link
          to={`/${urlLocale}`}
          title="Back to main page"
          className="home-link"
        >
          <HomeIcon className="home-link-icon" />
        </Link>
      </div>
      <div className="article-container">
        <Markdown components={{ img: ArticleImage }}>{article}</Markdown>
      </div>
    </>
  );
};

export default Article;
