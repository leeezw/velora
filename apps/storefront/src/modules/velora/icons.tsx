const drawings = {
  arrow: <path d="M3 12h17m-7-7 7 7-7 7" />,
  check: <path d="m4 12 5.5 5.5L20 6.5" strokeWidth="1.8" />,
  down: <path d="m4 8 8 8 8-8" />,
  search: <><circle cx="10.5" cy="10.5" r="7.8" /><path d="m16 16 6 6" /></>,
  account: <><circle cx="12" cy="7.3" r="5" /><path d="M3 21a9 8.6 0 0 1 18 0Z" /></>,
  bag: <path d="M4.8 7.5h14.4L21 21H3ZM8.5 10V6a3.5 3.5 0 0 1 7 0v4" />,
  heart: <path d="M12 21 3.6 12.6C-2 6.8 5.8-.5 11.4 5.1l.6.6.6-.6C18.2-.5 26 6.8 20.4 12.6Z" />,
  star: <path d="m12 1.8 3.1 6.5 7.2.9-5.3 5 .14 1.2 1.14 6.1L12 18l-6.28 3.5L7 14.2l-5.3-5 7.2-.9Z" />,
  halfStar: <><path d="m12 1.8 3.1 6.5 7.2.9-5.3 5 1.28 7.3L12 18l-6.28 3.5L7 14.2l-5.3-5 7.2-.9Z" /><path fill="currentColor" d="M12 1.8V18l-6.28 3.5L7 14.2l-5.3-5 7.2-.9Z" /></>,
  gem: <path d="M1 8 5 2h14l4 6-11 14ZM1 8h22M5 2l3.2 6L12 2l3.8 6L19 2M8.2 8 12 22l3.8-14" />,
  drop: <path d="M12 1C10 4 3.6 10.4 3.6 15.1a8.4 8.4 0 0 0 16.8 0C20.4 10.4 14 4 12 1ZM13 20.6c2.6-.4 4.4-2.5 4.6-4.8" />,
  box: <path d="m1 5.7 11-4.6 11 4.6v12.9L12 23 1 18.6ZM1 5.7 12 10l11-4.3M12 10v13M6.5 3.4l11 4.4" />,
  returns: <path d="M1.8 10a10.3 10.3 0 0 1 19.6-2.2M22 2v6h-6m6.2 6A10.3 10.3 0 0 1 2.6 16.2M2 22v-6h6" />,
  instagram: <><rect x="2" y="2" width="20" height="20" rx="5.4" /><circle cx="12" cy="12" r="4.7" /><circle cx="18" cy="6" r=".65" fill="currentColor" /></>,
  tiktok: <path fill="currentColor" stroke="none" d="M14 1h3.3c.4 3.5 2.5 5.4 5.7 5.6v3.8c-2-.2-4-.9-5.7-2.1v7.6a7.3 7.3 0 1 1-8.7-7.2l2.1-.1v4a3.6 3.6 0 1 0 2.7 3.5V1Z" />,
  pinterest: <path fill="currentColor" stroke="none" d="M9.1 22.7c1.2-2.1 1.7-4.6 2.3-7 4.8 4.5 11-1 10.5-6.4C21.3-2.6 2-1.2 2 10.5c0 3.2 1.6 5.5 4.1 6.5l.8-2.8c-4.1-5 1.5-12.4 7-10 6.8 2.3 3.9 13-1 10-1.8-1 2.6-8-1.6-8-2.4 0-3 3.4-2.1 5.3-1 4-2.4 8-1.4 11.5Z" />,
  facebook: <path fill="currentColor" stroke="none" d="M9 23V13H6V9h3V6c0-3 1.6-5 5.3-5h3.2v3.8h-2c-1.7 0-2 .8-2 2V9h4l-.6 4h-3.4v10Z" />,
  youtube: <path fill="currentColor" fillRule="evenodd" stroke="none" d="M1 7c.3-1.7 1.2-2.3 3-2.6a100 100 0 0 1 16 0c1.8.3 2.7.9 3 2.6a35 35 0 0 1 0 10c-.3 1.7-1.2 2.3-3 2.6a100 100 0 0 1-16 0C2.2 19.3 1.3 18.7 1 17A35 35 0 0 1 1 7Zm9 1.5v7l6-3.5Z" />,
}

export type IconName = keyof typeof drawings

export function Icon({ name }: { name: IconName }) {
  return (
    <svg className={`v-icon v-icon-${name}`} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {drawings[name]}
    </svg>
  )
}

export function BagIcon({ count }: { count: number }) {
  return (
    <>
      <Icon name="bag" />
      <span className="velora-bag-count" aria-hidden="true">{count}</span>
      <span className="sr-only">{`Bag (${count})`}</span>
    </>
  )
}
