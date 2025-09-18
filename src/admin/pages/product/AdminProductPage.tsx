import { Navigate, useNavigate, useParams } from 'react-router';
import { useProduct } from '@/admin/hooks/useProduct';
import { CustomFullScreenLoading } from '@/components/custom/CustomFullScreenLoading';
import { ProductForm } from './ui/ProductForm';
import type { Product } from '@/interfaces/product.interface';
import { toast } from 'sonner';

export const AdminProductPage = () => {
  const { id } = useParams();
  const { isLoading, data: product, isError, mutation } = useProduct(id || '');
  const navigate = useNavigate();

  const productTitle = id === 'new' ? 'Nuevo producto' : 'Editar producto';
  const productSubtitle =
    id === 'new'
      ? 'Aquí puedes crear un nuevo producto.'
      : 'Aquí puedes editar el producto.';

  const handleSubmit = async (productLike: Partial<Product> & { files?: File[] }) => {
    console.log(productLike);
    await mutation.mutateAsync(productLike, {
      onSuccess: (data) => {
        toast.success('Product update successfully', {
          position: 'top-right'
        });
        navigate(`/admin/products/${data.id}`)
      },
      onError: (error) => {
        console.log(error);
        toast.error('Error update product');
      }
    });
  }

  if (isError) {
    return <Navigate to='/admin/products' />
  }

  if (isLoading) {
    return <CustomFullScreenLoading />
  }

  if (!product) {
    return <Navigate to='/admin/products' />;
  }

  return <ProductForm isPending={mutation.isPending} title={productTitle} subTitle={productSubtitle} product={product} onSubmit={handleSubmit} />

};