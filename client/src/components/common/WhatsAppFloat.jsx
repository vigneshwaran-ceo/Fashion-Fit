import { FaWhatsapp } from 'react-icons/fa';
import { SHOP_INFO } from '../../utils/constants';
import { getWhatsAppLink } from '../../utils/helpers';

const WhatsAppFloat = () => {
  const link = getWhatsAppLink(SHOP_INFO.whatsapp, 'Hi! I would like to know more about your dress collections.');

  return (
    <a
      href={link}
      target="_blank"
      rel="noreferrer"
      className="whatsapp-float"
      title="Chat on WhatsApp"
      id="whatsapp-float"
    >
      <FaWhatsapp />
    </a>
  );
};

export default WhatsAppFloat;
