import ProductDeatils from '@/app/components/Ui/ProductDeatils'

async function getProduct(id: string) {
  const res = await fetch(`https://dummyjson.com/products/${id}`, {
    cache: 'no-store'  // ✅ SSR
  });
  return res.json();
}

const page = async ({ params }: { params: { id: string } }) => {
  const { id } = await params;
  const product = await getProduct(id);

  return (
    <div>
      <ProductDeatils id={id} initialData={product}/>
    </div>
  )
}

export default page