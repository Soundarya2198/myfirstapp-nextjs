// type Props = {
//   params: {
//     id: string;
//   };
// };

// export default async function Blog({ params }: Props) {
//   const { id } = await params;
//   return (
//     <div>
//       <p>This is blog {id}</p>
//     </div>
//   );
// }
import About from "./../../about/page";

type Post = {
  title: string;
};

type Props = {
  params: {
    id: string;
  };
};
const blog = async ({ params }: Props) => {
  const { id } = await params;
  const data = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
  const res: Post = await data.json();

  return (
    <div>
      Title: {res.title}
      <About />
    </div>
  );
};
export default blog;
