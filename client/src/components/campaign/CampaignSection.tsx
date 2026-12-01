import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Box, Button, Typography } from '@mui/material';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import EventAvailableIcon from '@mui/icons-material/EventAvailable';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import SchoolOutlinedIcon from '@mui/icons-material/SchoolOutlined';
import SupportAgentOutlinedIcon from '@mui/icons-material/SupportAgentOutlined';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import WorkOutlineIcon from '@mui/icons-material/WorkOutline';
import Section from '../landing/Section';
import { brand } from '../../theme';
import { WHATSAPP_URL } from '../../data/recruitment';
import { Campaign, CampaignIcon, getActiveCampaign } from '../../data/campaigns';

const icons: Record<CampaignIcon, typeof AttachMoneyIcon> = {
  pay: AttachMoneyIcon,
  matching: WorkOutlineIcon,
  events: EventAvailableIcon,
  training: SchoolOutlinedIcon,
  support: SupportAgentOutlinedIcon,
};

// Light orange panel so the campaign stands out from the beige hero above without looking like an ad
export const CAMPAIGN_BG = '#FFF4EA';

type Props = {
  // Defaults to the campaign that is running now
  campaign?: Campaign | null;
};

const CampaignSection: React.FC<Props> = ({ campaign = getActiveCampaign() }) => {
  if (!campaign) {
    return null;
  }
  return (
    <Section id="campaign">
      <Box
        sx={{
          bgcolor: CAMPAIGN_BG,
          borderRadius: '20px',
          borderTop: { xs: `6px solid ${brand.orange}`, md: 'none' },
          borderLeft: { md: `8px solid ${brand.orange}` },
          p: { xs: '28px 20px', md: 6 },
          display: 'grid',
          gridTemplateColumns: { md: '5fr 7fr' },
          gap: { xs: 3.5, md: 6 },
          alignItems: 'start',
        }}
      >
        <Box>
          <Typography
            component="p"
            sx={{
              display: 'inline-block',
              px: 1.75,
              py: 0.5,
              borderRadius: 100,
              bgcolor: brand.orange,
              color: brand.darkBlue,
              fontWeight: 700,
              fontSize: 15,
            }}
          >
            {campaign.badge}
          </Typography>
          <Typography
            variant="h2"
            sx={{ mt: 1.75, color: brand.textDark, fontWeight: 700, lineHeight: 1.4, fontSize: { xs: '1.6rem', md: '2rem' } }}
          >
            {campaign.title}
          </Typography>
          <Typography sx={{ mt: 1.5, color: brand.textDark, fontSize: 17 }}>{campaign.intro}</Typography>
        </Box>
        <Box>
          {campaign.perksTitle && (
            <Typography variant="h4" component="h3" sx={{ mb: 1.75, color: brand.textDark, fontWeight: 700 }}>
              {campaign.perksTitle}
            </Typography>
          )}
          <Box
            component="ul"
            sx={{
              listStyle: 'none',
              m: 0,
              p: 0,
              display: 'grid',
              gap: 1.5,
              // Three across on tablets, one per row elsewhere
              gridTemplateColumns: { xs: '1fr', sm: `repeat(${campaign.perks.length}, 1fr)`, md: '1fr' },
            }}
          >
            {campaign.perks.map((perk) => {
              const Icon = icons[perk.icon];
              return (
                <Box
                  component="li"
                  key={perk.title}
                  sx={{
                    bgcolor: brand.white,
                    borderRadius: '16px',
                    p: 2,
                    display: 'flex',
                    flexDirection: { xs: 'row', sm: 'column', md: 'row' },
                    alignItems: 'flex-start',
                    gap: 1.75,
                    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.06)',
                  }}
                >
                  <Box
                    sx={{
                      flexShrink: 0,
                      width: 52,
                      height: 52,
                      borderRadius: '50%',
                      bgcolor: brand.beige,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Icon sx={{ fontSize: 28, color: brand.orange }} />
                  </Box>
                  <Box>
                    <Typography variant="h5" component="h4" sx={{ color: brand.textDark, fontWeight: 700 }}>
                      {perk.title}
                    </Typography>
                    <Typography sx={{ mt: 0.5, color: brand.text }}>{perk.text}</Typography>
                  </Box>
                </Box>
              );
            })}
          </Box>
          {campaign.note && (
            <Box
              sx={{
                mt: 2.5,
                display: 'flex',
                gap: 1.25,
                alignItems: 'flex-start',
                p: '12px 14px',
                bgcolor: brand.white,
                border: '1px solid #F3D3B8',
                borderRadius: '12px',
              }}
            >
              <InfoOutlinedIcon sx={{ fontSize: 20, mt: '2px', color: brand.blue }} />
              <Typography sx={{ color: brand.textDark, fontSize: 15 }}>{campaign.note}</Typography>
            </Box>
          )}
          {campaign.closing && (
            <Typography sx={{ mt: 2.25, color: brand.textDark, fontWeight: 700, fontSize: 17 }}>{campaign.closing}</Typography>
          )}
          <Box sx={{ mt: 4, display: 'flex', flexWrap: 'wrap', gap: 2 }}>
            <Button
              component={RouterLink}
              to="/apply"
              variant="contained"
              size="large"
              sx={{ flex: { xs: '1 1 100%', md: '0 0 auto' } }}
            >
              立即申請
            </Button>
            <Button
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener"
              variant="outlined"
              size="large"
              startIcon={<WhatsAppIcon sx={{ color: '#25D366' }} />}
              sx={{ color: brand.textDark, flex: { xs: '1 1 100%', md: '0 0 auto' } }}
            >
              WhatsApp 查詢
            </Button>
          </Box>
        </Box>
      </Box>
    </Section>
  );
};

export default CampaignSection;
