import { getAllPosts } from '@/lib/api'
import NewsletterArticleList from '@/components/newsletter/NewsletterArticleList'
import NewsletterIndexLayout from '@/components/newsletter/NewsletterIndexLayout'
import NewsletterPaginationLinks from '@/components/newsletter/NewsletterPaginationLinks'
import {
  getNewsletterPrevNextUrls,
  getNewsletterTotalPages,
  getPostsForNewsletterPage,
} from '@/lib/newsletter-pagination'

export default function NewsletterPage() {
  const posts = getAllPosts()
  const totalPages = getNewsletterTotalPages(posts.length)
  const pagePosts = getPostsForNewsletterPage(posts, 1)
  const { next } = getNewsletterPrevNextUrls(1, totalPages)

  return (
    <>
      <NewsletterPaginationLinks next={next} />
      <NewsletterIndexLayout>
        <NewsletterArticleList
          posts={pagePosts}
          currentPage={1}
          totalPages={totalPages}
        />
      </NewsletterIndexLayout>
    </>
  )
}
