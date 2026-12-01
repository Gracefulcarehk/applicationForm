import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Box, Link, Typography } from '@mui/material';
import { brand } from '../../theme';
import { Campaign, getActiveCampaign } from '../../data/campaigns';
import { CAMPAIGN_BG } from './CampaignSection';

type Props = {
  // Defaults to the campaign that is running now
  campaign?: Campaign | null;
};

// Short reminder above the application form, for visitors who arrive here without seeing the landing page
const CampaignApplyNotice: React.FC<Props> = ({ campaign = getActiveCampaign() }) => {
  if (!campaign?.applyNotice) {
    return null;
  }
  return (
    <Box
      component="aside"
      aria-label={campaign.name}
      sx={{ mt: 2.5, p: '14px 16px', bgcolor: CAMPAIGN_BG, borderLeft: `6px solid ${brand.orange}`, borderRadius: '12px' }}
    >
      <Typography
        component="p"
        sx={{
          display: 'inline-block',
          px: 1.25,
          py: 0.25,
          borderRadius: 100,
          bgcolor: brand.orange,
          color: brand.darkBlue,
          fontWeight: 700,
          fontSize: 13,
        }}
      >
        {campaign.name}
      </Typography>
      <Typography sx={{ mt: 0.75, color: brand.textDark }}>{campaign.applyNotice}</Typography>
      <Link
        component={RouterLink}
        to="/#campaign"
        sx={{ display: 'inline-flex', alignItems: 'center', minHeight: 44, color: '#3E5190', fontWeight: 600, textUnderlineOffset: 3 }}
      >
        了解詳情
      </Link>
    </Box>
  );
};

export default CampaignApplyNotice;
