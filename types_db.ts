export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: '14.5';
  };
  public: {
    Tables: {
      ability: {
        Row: {
          ability_number: number;
          created_at: string;
          description: string | null;
          flavor_text: string;
          gen: number;
          id: number;
          identifier: string;
          is_champions: boolean;
          name_en: string;
          name_ja: string;
          name_ko: string;
        };
        ComputedFields: never;
        Insert: {
          ability_number: number;
          created_at?: string;
          description?: string | null;
          flavor_text: string;
          gen: number;
          id?: number;
          identifier: string;
          is_champions?: boolean;
          name_en: string;
          name_ja: string;
          name_ko: string;
        };
        Update: {
          ability_number?: number;
          created_at?: string;
          description?: string | null;
          flavor_text?: string;
          gen?: number;
          id?: number;
          identifier?: string;
          is_champions?: boolean;
          name_en?: string;
          name_ja?: string;
          name_ko?: string;
        };
        Relationships: [];
      };
      acquisition_method: {
        Row: {
          id: number;
          identifier: string;
          name_ko: string;
          sort_order: number;
        };
        ComputedFields: never;
        Insert: {
          id?: never;
          identifier: string;
          name_ko: string;
          sort_order: number;
        };
        Update: {
          id?: never;
          identifier?: string;
          name_ko?: string;
          sort_order?: number;
        };
        Relationships: [];
      };
      champions_move: {
        Row: {
          accuracy: number | null;
          base_move_id: number | null;
          created_at: string;
          damage_class_id: number | null;
          description: string | null;
          effect_chance: number | null;
          id: number;
          identifier: string;
          name_en: string | null;
          name_ja: string | null;
          name_ko: string | null;
          power: number | null;
          pp: number | null;
          priority: number;
          target_id: number | null;
          type_id: number | null;
        };
        ComputedFields: never;
        Insert: {
          accuracy?: number | null;
          base_move_id?: number | null;
          created_at?: string;
          damage_class_id?: number | null;
          description?: string | null;
          effect_chance?: number | null;
          id?: number;
          identifier: string;
          name_en?: string | null;
          name_ja?: string | null;
          name_ko?: string | null;
          power?: number | null;
          pp?: number | null;
          priority?: number;
          target_id?: number | null;
          type_id?: number | null;
        };
        Update: {
          accuracy?: number | null;
          base_move_id?: number | null;
          created_at?: string;
          damage_class_id?: number | null;
          description?: string | null;
          effect_chance?: number | null;
          id?: number;
          identifier?: string;
          name_en?: string | null;
          name_ja?: string | null;
          name_ko?: string | null;
          power?: number | null;
          pp?: number | null;
          priority?: number;
          target_id?: number | null;
          type_id?: number | null;
        };
        Relationships: [
          {
            foreignKeyName: 'champions_move_base_move_id_fkey';
            columns: ['base_move_id'];
            isOneToOne: true;
            referencedRelation: 'move';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'champions_move_base_move_id_fkey';
            columns: ['base_move_id'];
            isOneToOne: true;
            referencedRelation: 'move_current';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'champions_move_base_move_id_fkey';
            columns: ['base_move_id'];
            isOneToOne: true;
            referencedRelation: 'move_latest';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'champions_move_base_move_id_fkey';
            columns: ['base_move_id'];
            isOneToOne: true;
            referencedRelation: 'poke_move_la_view';
            referencedColumns: ['move_id'];
          },
          {
            foreignKeyName: 'champions_move_base_move_id_fkey';
            columns: ['base_move_id'];
            isOneToOne: true;
            referencedRelation: 'poke_move_vm_view';
            referencedColumns: ['move_id'];
          },
          {
            foreignKeyName: 'champions_move_base_move_id_fkey';
            columns: ['base_move_id'];
            isOneToOne: true;
            referencedRelation: 'poke_move_za_view';
            referencedColumns: ['move_id'];
          },
          {
            foreignKeyName: 'champions_move_damage_class_id_fkey';
            columns: ['damage_class_id'];
            isOneToOne: false;
            referencedRelation: 'damage_class';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'champions_move_damage_class_id_fkey';
            columns: ['damage_class_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_la_view';
            referencedColumns: ['damage_class_id'];
          },
          {
            foreignKeyName: 'champions_move_damage_class_id_fkey';
            columns: ['damage_class_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_vm_view';
            referencedColumns: ['damage_class_id'];
          },
          {
            foreignKeyName: 'champions_move_damage_class_id_fkey';
            columns: ['damage_class_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_za_view';
            referencedColumns: ['damage_class_id'];
          },
          {
            foreignKeyName: 'champions_move_target_id_fkey';
            columns: ['target_id'];
            isOneToOne: false;
            referencedRelation: 'move_target';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'champions_move_type_id_fkey';
            columns: ['type_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_la_view';
            referencedColumns: ['type_id'];
          },
          {
            foreignKeyName: 'champions_move_type_id_fkey';
            columns: ['type_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_vm_view';
            referencedColumns: ['type_id'];
          },
          {
            foreignKeyName: 'champions_move_type_id_fkey';
            columns: ['type_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_za_view';
            referencedColumns: ['type_id'];
          },
          {
            foreignKeyName: 'champions_move_type_id_fkey';
            columns: ['type_id'];
            isOneToOne: false;
            referencedRelation: 'type';
            referencedColumns: ['id'];
          },
        ];
      };
      champions_move_property_map: {
        Row: {
          base_move_id: number;
          created_at: string;
          property_id: number;
        };
        ComputedFields: never;
        Insert: {
          base_move_id: number;
          created_at?: string;
          property_id: number;
        };
        Update: {
          base_move_id?: number;
          created_at?: string;
          property_id?: number;
        };
        Relationships: [
          {
            foreignKeyName: 'champions_move_property_map_base_move_id_fkey';
            columns: ['base_move_id'];
            isOneToOne: false;
            referencedRelation: 'champions_move';
            referencedColumns: ['base_move_id'];
          },
          {
            foreignKeyName: 'champions_move_property_map_property_id_fkey';
            columns: ['property_id'];
            isOneToOne: false;
            referencedRelation: 'move_property';
            referencedColumns: ['id'];
          },
        ];
      };
      champions_poke_move: {
        Row: {
          id: number;
          move_id: number;
          poke_key: string;
        };
        ComputedFields: never;
        Insert: {
          id?: never;
          move_id: number;
          poke_key: string;
        };
        Update: {
          id?: never;
          move_id?: number;
          poke_key?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'champions_poke_move_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'move';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'champions_poke_move_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'move_current';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'champions_poke_move_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'move_latest';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'champions_poke_move_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_la_view';
            referencedColumns: ['move_id'];
          },
          {
            foreignKeyName: 'champions_poke_move_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_vm_view';
            referencedColumns: ['move_id'];
          },
          {
            foreignKeyName: 'champions_poke_move_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_za_view';
            referencedColumns: ['move_id'];
          },
          {
            foreignKeyName: 'champions_poke_move_poke_key_fkey';
            columns: ['poke_key'];
            isOneToOne: false;
            referencedRelation: 'champions_learnset';
            referencedColumns: ['poke_key'];
          },
          {
            foreignKeyName: 'champions_poke_move_poke_key_fkey';
            columns: ['poke_key'];
            isOneToOne: false;
            referencedRelation: 'champions_move_learner';
            referencedColumns: ['poke_key'];
          },
          {
            foreignKeyName: 'champions_poke_move_poke_key_fkey';
            columns: ['poke_key'];
            isOneToOne: false;
            referencedRelation: 'national_pokedex_with_stat';
            referencedColumns: ['poke_key'];
          },
          {
            foreignKeyName: 'champions_poke_move_poke_key_fkey';
            columns: ['poke_key'];
            isOneToOne: false;
            referencedRelation: 'poke';
            referencedColumns: ['poke_key'];
          },
          {
            foreignKeyName: 'champions_poke_move_poke_key_fkey';
            columns: ['poke_key'];
            isOneToOne: false;
            referencedRelation: 'poke_learnset';
            referencedColumns: ['poke_key'];
          },
        ];
      };
      contest_effect: {
        Row: {
          appeal: number | null;
          description_en: string | null;
          description_ko: string | null;
          id: number;
          jam: number | null;
        };
        ComputedFields: never;
        Insert: {
          appeal?: number | null;
          description_en?: string | null;
          description_ko?: string | null;
          id?: number;
          jam?: number | null;
        };
        Update: {
          appeal?: number | null;
          description_en?: string | null;
          description_ko?: string | null;
          id?: number;
          jam?: number | null;
        };
        Relationships: [];
      };
      contest_type: {
        Row: {
          id: number;
          identifier: string;
          name_en: string | null;
          name_ja: string | null;
          name_ko: string | null;
        };
        ComputedFields: never;
        Insert: {
          id?: number;
          identifier: string;
          name_en?: string | null;
          name_ja?: string | null;
          name_ko?: string | null;
        };
        Update: {
          id?: number;
          identifier?: string;
          name_en?: string | null;
          name_ja?: string | null;
          name_ko?: string | null;
        };
        Relationships: [];
      };
      damage_class: {
        Row: {
          id: number;
          identifier: string;
          name_en: string;
          name_ja: string;
          name_ko: string;
        };
        ComputedFields: never;
        Insert: {
          id?: number;
          identifier: string;
          name_en: string;
          name_ja: string;
          name_ko: string;
        };
        Update: {
          id?: number;
          identifier?: string;
          name_en?: string;
          name_ja?: string;
          name_ko?: string;
        };
        Relationships: [];
      };
      dex_entry: {
        Row: {
          dex_number: number;
          dex_region_id: number;
          id: number;
          poke_key: string;
        };
        ComputedFields: never;
        Insert: {
          dex_number: number;
          dex_region_id: number;
          id?: number;
          poke_key: string;
        };
        Update: {
          dex_number?: number;
          dex_region_id?: number;
          id?: number;
          poke_key?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'dex_entry_dex_region_id_fkey';
            columns: ['dex_region_id'];
            isOneToOne: false;
            referencedRelation: 'dex_region';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'dex_entry_poke_key_fkey';
            columns: ['poke_key'];
            isOneToOne: false;
            referencedRelation: 'champions_learnset';
            referencedColumns: ['poke_key'];
          },
          {
            foreignKeyName: 'dex_entry_poke_key_fkey';
            columns: ['poke_key'];
            isOneToOne: false;
            referencedRelation: 'champions_move_learner';
            referencedColumns: ['poke_key'];
          },
          {
            foreignKeyName: 'dex_entry_poke_key_fkey';
            columns: ['poke_key'];
            isOneToOne: false;
            referencedRelation: 'national_pokedex_with_stat';
            referencedColumns: ['poke_key'];
          },
          {
            foreignKeyName: 'dex_entry_poke_key_fkey';
            columns: ['poke_key'];
            isOneToOne: false;
            referencedRelation: 'poke';
            referencedColumns: ['poke_key'];
          },
          {
            foreignKeyName: 'dex_entry_poke_key_fkey';
            columns: ['poke_key'];
            isOneToOne: false;
            referencedRelation: 'poke_learnset';
            referencedColumns: ['poke_key'];
          },
        ];
      };
      dex_entry_backup: {
        Row: {
          dex_number: number | null;
          dex_region_id: number | null;
          id: number | null;
          poke_key: string | null;
        };
        ComputedFields: never;
        Insert: {
          dex_number?: number | null;
          dex_region_id?: number | null;
          id?: number | null;
          poke_key?: string | null;
        };
        Update: {
          dex_number?: number | null;
          dex_region_id?: number | null;
          id?: number | null;
          poke_key?: string | null;
        };
        Relationships: [];
      };
      dex_group: {
        Row: {
          description: string;
          game_group: string;
          game_group_ko: string;
          id: number;
        };
        ComputedFields: never;
        Insert: {
          description: string;
          game_group: string;
          game_group_ko: string;
          id?: number;
        };
        Update: {
          description?: string;
          game_group?: string;
          game_group_ko?: string;
          id?: number;
        };
        Relationships: [];
      };
      dex_region: {
        Row: {
          id: number;
          identifier: string;
          is_primary: boolean;
          order_index: number;
          region_ko: string | null;
          version_group_id: number;
        };
        ComputedFields: never;
        Insert: {
          id?: number;
          identifier: string;
          is_primary?: boolean;
          order_index: number;
          region_ko?: string | null;
          version_group_id: number;
        };
        Update: {
          id?: number;
          identifier?: string;
          is_primary?: boolean;
          order_index?: number;
          region_ko?: string | null;
          version_group_id?: number;
        };
        Relationships: [
          {
            foreignKeyName: 'dex_region_version_group_id_fkey';
            columns: ['version_group_id'];
            isOneToOne: false;
            referencedRelation: 'version_group';
            referencedColumns: ['id'];
          },
        ];
      };
      dex_region_backup: {
        Row: {
          dex_group_id: number | null;
          id: number | null;
          order_index: number | null;
          region: string | null;
          region_ko: string | null;
        };
        ComputedFields: never;
        Insert: {
          dex_group_id?: number | null;
          id?: number | null;
          order_index?: number | null;
          region?: string | null;
          region_ko?: string | null;
        };
        Update: {
          dex_group_id?: number | null;
          id?: number | null;
          order_index?: number | null;
          region?: string | null;
          region_ko?: string | null;
        };
        Relationships: [];
      };
      egg_group: {
        Row: {
          id: number;
          identifier: string;
          name_en: string;
          name_ja: string;
          name_ko: string;
        };
        ComputedFields: never;
        Insert: {
          id?: number;
          identifier: string;
          name_en: string;
          name_ja: string;
          name_ko: string;
        };
        Update: {
          id?: number;
          identifier?: string;
          name_en?: string;
          name_ja?: string;
          name_ko?: string;
        };
        Relationships: [];
      };
      evolution_chain: {
        Row: {
          id: number;
        };
        ComputedFields: never;
        Insert: {
          id: number;
        };
        Update: {
          id?: number;
        };
        Relationships: [];
      };
      evolution_condition: {
        Row: {
          evolution_detail_id: number;
          id: number;
          key: string;
          value: string;
        };
        ComputedFields: never;
        Insert: {
          evolution_detail_id: number;
          id?: never;
          key: string;
          value: string;
        };
        Update: {
          evolution_detail_id?: number;
          id?: never;
          key?: string;
          value?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'evolution_condition_evolution_detail_id_fkey';
            columns: ['evolution_detail_id'];
            isOneToOne: false;
            referencedRelation: 'evolution_detail';
            referencedColumns: ['id'];
          },
        ];
      };
      evolution_detail: {
        Row: {
          display: string;
          evolution_node_id: number;
          id: number;
          sort_order: number;
          trigger: string;
        };
        ComputedFields: never;
        Insert: {
          display: string;
          evolution_node_id: number;
          id?: never;
          sort_order?: number;
          trigger: string;
        };
        Update: {
          display?: string;
          evolution_node_id?: number;
          id?: never;
          sort_order?: number;
          trigger?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'evolution_detail_evolution_node_id_fkey';
            columns: ['evolution_node_id'];
            isOneToOne: false;
            referencedRelation: 'evolution_node';
            referencedColumns: ['id'];
          },
        ];
      };
      evolution_node: {
        Row: {
          evolution_chain_id: number;
          id: number;
          parent_node_id: number | null;
          poke_key: string;
          sort_order: number;
        };
        ComputedFields: never;
        Insert: {
          evolution_chain_id: number;
          id?: never;
          parent_node_id?: number | null;
          poke_key: string;
          sort_order?: number;
        };
        Update: {
          evolution_chain_id?: number;
          id?: never;
          parent_node_id?: number | null;
          poke_key?: string;
          sort_order?: number;
        };
        Relationships: [
          {
            foreignKeyName: 'evolution_node_evolution_chain_id_fkey';
            columns: ['evolution_chain_id'];
            isOneToOne: false;
            referencedRelation: 'evolution_chain';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'evolution_node_evolution_chain_id_fkey';
            columns: ['evolution_chain_id'];
            isOneToOne: false;
            referencedRelation: 'evolution_summary';
            referencedColumns: ['chain_id'];
          },
          {
            foreignKeyName: 'evolution_node_parent_node_id_fkey';
            columns: ['parent_node_id'];
            isOneToOne: false;
            referencedRelation: 'evolution_node';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'evolution_node_poke_key_fkey';
            columns: ['poke_key'];
            isOneToOne: false;
            referencedRelation: 'champions_learnset';
            referencedColumns: ['poke_key'];
          },
          {
            foreignKeyName: 'evolution_node_poke_key_fkey';
            columns: ['poke_key'];
            isOneToOne: false;
            referencedRelation: 'champions_move_learner';
            referencedColumns: ['poke_key'];
          },
          {
            foreignKeyName: 'evolution_node_poke_key_fkey';
            columns: ['poke_key'];
            isOneToOne: false;
            referencedRelation: 'national_pokedex_with_stat';
            referencedColumns: ['poke_key'];
          },
          {
            foreignKeyName: 'evolution_node_poke_key_fkey';
            columns: ['poke_key'];
            isOneToOne: false;
            referencedRelation: 'poke';
            referencedColumns: ['poke_key'];
          },
          {
            foreignKeyName: 'evolution_node_poke_key_fkey';
            columns: ['poke_key'];
            isOneToOne: false;
            referencedRelation: 'poke_learnset';
            referencedColumns: ['poke_key'];
          },
        ];
      };
      form: {
        Row: {
          form_group_id: number | null;
          id: number;
          identifier: string;
          name_en: string;
          name_ja: string;
          name_ko: string;
          short_ko: string | null;
        };
        ComputedFields: never;
        Insert: {
          form_group_id?: number | null;
          id?: number;
          identifier: string;
          name_en: string;
          name_ja: string;
          name_ko: string;
          short_ko?: string | null;
        };
        Update: {
          form_group_id?: number | null;
          id?: number;
          identifier?: string;
          name_en?: string;
          name_ja?: string;
          name_ko?: string;
          short_ko?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'form_form_group_id_fkey';
            columns: ['form_group_id'];
            isOneToOne: false;
            referencedRelation: 'form_group';
            referencedColumns: ['id'];
          },
        ];
      };
      form_group: {
        Row: {
          id: number;
          identifier: string;
          name_en: string;
          name_ja: string;
          name_ko: string;
          sort_order: number;
        };
        ComputedFields: never;
        Insert: {
          id?: never;
          identifier: string;
          name_en: string;
          name_ja: string;
          name_ko: string;
          sort_order: number;
        };
        Update: {
          id?: never;
          identifier?: string;
          name_en?: string;
          name_ja?: string;
          name_ko?: string;
          sort_order?: number;
        };
        Relationships: [];
      };
      location: {
        Row: {
          dlc: string | null;
          id: number;
          identifier: string;
          name_en: string;
          name_ko: string | null;
          region: string;
        };
        ComputedFields: never;
        Insert: {
          dlc?: string | null;
          id?: never;
          identifier: string;
          name_en: string;
          name_ko?: string | null;
          region: string;
        };
        Update: {
          dlc?: string | null;
          id?: never;
          identifier?: string;
          name_en?: string;
          name_ko?: string | null;
          region?: string;
        };
        Relationships: [];
      };
      move: {
        Row: {
          accuracy: number | null;
          contest_effect_id: number | null;
          contest_type_id: number | null;
          created_at: string;
          damage_class_id: number | null;
          description: string;
          effect_chance: number | null;
          generation: number;
          id: number;
          identifier: string;
          is_contact: boolean | null;
          move_number: number | null;
          name_en: string;
          name_ja: string;
          name_ko: string;
          power: number | null;
          pp: number | null;
          priority: number;
          super_contest_effect_id: number | null;
          target_id: number;
          type_id: number;
          variant_id: number | null;
        };
        ComputedFields: never;
        Insert: {
          accuracy?: number | null;
          contest_effect_id?: number | null;
          contest_type_id?: number | null;
          created_at?: string;
          damage_class_id?: number | null;
          description: string;
          effect_chance?: number | null;
          generation: number;
          id?: number;
          identifier: string;
          is_contact?: boolean | null;
          move_number?: number | null;
          name_en: string;
          name_ja: string;
          name_ko: string;
          power?: number | null;
          pp?: number | null;
          priority?: number;
          super_contest_effect_id?: number | null;
          target_id: number;
          type_id: number;
          variant_id?: number | null;
        };
        Update: {
          accuracy?: number | null;
          contest_effect_id?: number | null;
          contest_type_id?: number | null;
          created_at?: string;
          damage_class_id?: number | null;
          description?: string;
          effect_chance?: number | null;
          generation?: number;
          id?: number;
          identifier?: string;
          is_contact?: boolean | null;
          move_number?: number | null;
          name_en?: string;
          name_ja?: string;
          name_ko?: string;
          power?: number | null;
          pp?: number | null;
          priority?: number;
          super_contest_effect_id?: number | null;
          target_id?: number;
          type_id?: number;
          variant_id?: number | null;
        };
        Relationships: [
          {
            foreignKeyName: 'move_contest_effect_id_fkey';
            columns: ['contest_effect_id'];
            isOneToOne: false;
            referencedRelation: 'contest_effect';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'move_contest_type_id_fkey';
            columns: ['contest_type_id'];
            isOneToOne: false;
            referencedRelation: 'contest_type';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'move_damage_class_id_fkey';
            columns: ['damage_class_id'];
            isOneToOne: false;
            referencedRelation: 'damage_class';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'move_damage_class_id_fkey';
            columns: ['damage_class_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_la_view';
            referencedColumns: ['damage_class_id'];
          },
          {
            foreignKeyName: 'move_damage_class_id_fkey';
            columns: ['damage_class_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_vm_view';
            referencedColumns: ['damage_class_id'];
          },
          {
            foreignKeyName: 'move_damage_class_id_fkey';
            columns: ['damage_class_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_za_view';
            referencedColumns: ['damage_class_id'];
          },
          {
            foreignKeyName: 'move_super_contest_effect_id_fkey';
            columns: ['super_contest_effect_id'];
            isOneToOne: false;
            referencedRelation: 'super_contest_effect';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'move_target_id_fkey';
            columns: ['target_id'];
            isOneToOne: false;
            referencedRelation: 'move_target';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'move_type_id_fkey';
            columns: ['type_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_la_view';
            referencedColumns: ['type_id'];
          },
          {
            foreignKeyName: 'move_type_id_fkey';
            columns: ['type_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_vm_view';
            referencedColumns: ['type_id'];
          },
          {
            foreignKeyName: 'move_type_id_fkey';
            columns: ['type_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_za_view';
            referencedColumns: ['type_id'];
          },
          {
            foreignKeyName: 'move_type_id_fkey';
            columns: ['type_id'];
            isOneToOne: false;
            referencedRelation: 'type';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'move_variant_id_fkey';
            columns: ['variant_id'];
            isOneToOne: false;
            referencedRelation: 'move_variant';
            referencedColumns: ['id'];
          },
        ];
      };
      move_change_log: {
        Row: {
          champions_version: string | null;
          created_at: string;
          field: string;
          id: number;
          move_id: number;
          new_value: string | null;
          old_value: string | null;
          version_group_id: number;
        };
        ComputedFields: never;
        Insert: {
          champions_version?: string | null;
          created_at?: string;
          field: string;
          id?: number;
          move_id: number;
          new_value?: string | null;
          old_value?: string | null;
          version_group_id: number;
        };
        Update: {
          champions_version?: string | null;
          created_at?: string;
          field?: string;
          id?: number;
          move_id?: number;
          new_value?: string | null;
          old_value?: string | null;
          version_group_id?: number;
        };
        Relationships: [
          {
            foreignKeyName: 'move_change_log_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'move';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'move_change_log_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'move_current';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'move_change_log_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'move_latest';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'move_change_log_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_la_view';
            referencedColumns: ['move_id'];
          },
          {
            foreignKeyName: 'move_change_log_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_vm_view';
            referencedColumns: ['move_id'];
          },
          {
            foreignKeyName: 'move_change_log_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_za_view';
            referencedColumns: ['move_id'];
          },
          {
            foreignKeyName: 'move_change_log_version_group_id_fkey';
            columns: ['version_group_id'];
            isOneToOne: false;
            referencedRelation: 'version_group';
            referencedColumns: ['id'];
          },
        ];
      };
      move_effect: {
        Row: {
          effect_ko: string;
          from_version_group_id: number;
          id: number;
          move_id: number;
          series: string;
          source_rev_id: number | null;
          to_version_group_id: number | null;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          effect_ko: string;
          from_version_group_id: number;
          id?: never;
          move_id: number;
          series: string;
          source_rev_id?: number | null;
          to_version_group_id?: number | null;
          updated_at?: string;
        };
        Update: {
          effect_ko?: string;
          from_version_group_id?: number;
          id?: never;
          move_id?: number;
          series?: string;
          source_rev_id?: number | null;
          to_version_group_id?: number | null;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'move_effect_from_version_group_id_fkey';
            columns: ['from_version_group_id'];
            isOneToOne: false;
            referencedRelation: 'version_group';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'move_effect_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'move';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'move_effect_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'move_current';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'move_effect_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'move_latest';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'move_effect_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_la_view';
            referencedColumns: ['move_id'];
          },
          {
            foreignKeyName: 'move_effect_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_vm_view';
            referencedColumns: ['move_id'];
          },
          {
            foreignKeyName: 'move_effect_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_za_view';
            referencedColumns: ['move_id'];
          },
          {
            foreignKeyName: 'move_effect_to_version_group_id_fkey';
            columns: ['to_version_group_id'];
            isOneToOne: false;
            referencedRelation: 'version_group';
            referencedColumns: ['id'];
          },
        ];
      };
      move_latest_fallback: {
        Row: {
          accuracy: number | null;
          damage_class_id: number | null;
          description: string;
          effect_chance: number | null;
          move_id: number;
          note: string | null;
          power: number | null;
          pp: number | null;
          priority: number;
          target_id: number;
          type_id: number;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          accuracy?: number | null;
          damage_class_id?: number | null;
          description: string;
          effect_chance?: number | null;
          move_id: number;
          note?: string | null;
          power?: number | null;
          pp?: number | null;
          priority?: number;
          target_id: number;
          type_id: number;
          updated_at?: string;
        };
        Update: {
          accuracy?: number | null;
          damage_class_id?: number | null;
          description?: string;
          effect_chance?: number | null;
          move_id?: number;
          note?: string | null;
          power?: number | null;
          pp?: number | null;
          priority?: number;
          target_id?: number;
          type_id?: number;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'move_latest_fallback_damage_class_id_fkey';
            columns: ['damage_class_id'];
            isOneToOne: false;
            referencedRelation: 'damage_class';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'move_latest_fallback_damage_class_id_fkey';
            columns: ['damage_class_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_la_view';
            referencedColumns: ['damage_class_id'];
          },
          {
            foreignKeyName: 'move_latest_fallback_damage_class_id_fkey';
            columns: ['damage_class_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_vm_view';
            referencedColumns: ['damage_class_id'];
          },
          {
            foreignKeyName: 'move_latest_fallback_damage_class_id_fkey';
            columns: ['damage_class_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_za_view';
            referencedColumns: ['damage_class_id'];
          },
          {
            foreignKeyName: 'move_latest_fallback_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: true;
            referencedRelation: 'move';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'move_latest_fallback_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: true;
            referencedRelation: 'move_current';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'move_latest_fallback_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: true;
            referencedRelation: 'move_latest';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'move_latest_fallback_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: true;
            referencedRelation: 'poke_move_la_view';
            referencedColumns: ['move_id'];
          },
          {
            foreignKeyName: 'move_latest_fallback_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: true;
            referencedRelation: 'poke_move_vm_view';
            referencedColumns: ['move_id'];
          },
          {
            foreignKeyName: 'move_latest_fallback_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: true;
            referencedRelation: 'poke_move_za_view';
            referencedColumns: ['move_id'];
          },
          {
            foreignKeyName: 'move_latest_fallback_target_id_fkey';
            columns: ['target_id'];
            isOneToOne: false;
            referencedRelation: 'move_target';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'move_latest_fallback_type_id_fkey';
            columns: ['type_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_la_view';
            referencedColumns: ['type_id'];
          },
          {
            foreignKeyName: 'move_latest_fallback_type_id_fkey';
            columns: ['type_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_vm_view';
            referencedColumns: ['type_id'];
          },
          {
            foreignKeyName: 'move_latest_fallback_type_id_fkey';
            columns: ['type_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_za_view';
            referencedColumns: ['type_id'];
          },
          {
            foreignKeyName: 'move_latest_fallback_type_id_fkey';
            columns: ['type_id'];
            isOneToOne: false;
            referencedRelation: 'type';
            referencedColumns: ['id'];
          },
        ];
      };
      move_learn_method: {
        Row: {
          created_at: string;
          id: number;
          identifier: string;
          name_en: string;
          name_ja: string;
          name_ko: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          id?: number;
          identifier: string;
          name_en: string;
          name_ja: string;
          name_ko: string;
        };
        Update: {
          created_at?: string;
          id?: number;
          identifier?: string;
          name_en?: string;
          name_ja?: string;
          name_ko?: string;
        };
        Relationships: [];
      };
      move_meta: {
        Row: {
          ailment: string | null;
          ailment_chance: number | null;
          always_crit: boolean;
          crit_stage: number;
          drain_percent: number | null;
          flinch_chance: number | null;
          heal_percent: number | null;
          max_hits: number | null;
          min_hits: number | null;
          move_id: number;
          ohko: boolean;
          recoil_percent: number | null;
          switch_effect: string | null;
        };
        ComputedFields: never;
        Insert: {
          ailment?: string | null;
          ailment_chance?: number | null;
          always_crit?: boolean;
          crit_stage?: number;
          drain_percent?: number | null;
          flinch_chance?: number | null;
          heal_percent?: number | null;
          max_hits?: number | null;
          min_hits?: number | null;
          move_id: number;
          ohko?: boolean;
          recoil_percent?: number | null;
          switch_effect?: string | null;
        };
        Update: {
          ailment?: string | null;
          ailment_chance?: number | null;
          always_crit?: boolean;
          crit_stage?: number;
          drain_percent?: number | null;
          flinch_chance?: number | null;
          heal_percent?: number | null;
          max_hits?: number | null;
          min_hits?: number | null;
          move_id?: number;
          ohko?: boolean;
          recoil_percent?: number | null;
          switch_effect?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'move_meta_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: true;
            referencedRelation: 'move';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'move_meta_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: true;
            referencedRelation: 'move_current';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'move_meta_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: true;
            referencedRelation: 'move_latest';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'move_meta_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: true;
            referencedRelation: 'poke_move_la_view';
            referencedColumns: ['move_id'];
          },
          {
            foreignKeyName: 'move_meta_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: true;
            referencedRelation: 'poke_move_vm_view';
            referencedColumns: ['move_id'];
          },
          {
            foreignKeyName: 'move_meta_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: true;
            referencedRelation: 'poke_move_za_view';
            referencedColumns: ['move_id'];
          },
        ];
      };
      move_meta_stat_change: {
        Row: {
          chance: number | null;
          move_id: number;
          stages: number;
          stat: string;
          target: string;
        };
        ComputedFields: never;
        Insert: {
          chance?: number | null;
          move_id: number;
          stages: number;
          stat: string;
          target: string;
        };
        Update: {
          chance?: number | null;
          move_id?: number;
          stages?: number;
          stat?: string;
          target?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'move_meta_stat_change_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'move';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'move_meta_stat_change_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'move_current';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'move_meta_stat_change_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'move_latest';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'move_meta_stat_change_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_la_view';
            referencedColumns: ['move_id'];
          },
          {
            foreignKeyName: 'move_meta_stat_change_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_vm_view';
            referencedColumns: ['move_id'];
          },
          {
            foreignKeyName: 'move_meta_stat_change_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_za_view';
            referencedColumns: ['move_id'];
          },
        ];
      };
      move_property: {
        Row: {
          id: number;
          identifier: string;
          name_en: string | null;
          name_ko: string | null;
          sort_order: number | null;
        };
        ComputedFields: never;
        Insert: {
          id?: number;
          identifier: string;
          name_en?: string | null;
          name_ko?: string | null;
          sort_order?: number | null;
        };
        Update: {
          id?: number;
          identifier?: string;
          name_en?: string | null;
          name_ko?: string | null;
          sort_order?: number | null;
        };
        Relationships: [];
      };
      move_property_map: {
        Row: {
          move_id: number;
          property_id: number;
        };
        ComputedFields: never;
        Insert: {
          move_id: number;
          property_id: number;
        };
        Update: {
          move_id?: number;
          property_id?: number;
        };
        Relationships: [
          {
            foreignKeyName: 'move_property_map_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'move';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'move_property_map_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'move_current';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'move_property_map_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'move_latest';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'move_property_map_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_la_view';
            referencedColumns: ['move_id'];
          },
          {
            foreignKeyName: 'move_property_map_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_vm_view';
            referencedColumns: ['move_id'];
          },
          {
            foreignKeyName: 'move_property_map_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_za_view';
            referencedColumns: ['move_id'];
          },
          {
            foreignKeyName: 'move_property_map_property_id_fkey';
            columns: ['property_id'];
            isOneToOne: false;
            referencedRelation: 'move_property';
            referencedColumns: ['id'];
          },
        ];
      };
      move_target: {
        Row: {
          created_at: string;
          id: number;
          identifier: string;
          name_en: string;
          name_ja: string;
          name_ko: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          id?: number;
          identifier: string;
          name_en: string;
          name_ja: string;
          name_ko: string;
        };
        Update: {
          created_at?: string;
          id?: number;
          identifier?: string;
          name_en?: string;
          name_ja?: string;
          name_ko?: string;
        };
        Relationships: [];
      };
      move_variant: {
        Row: {
          created_at: string;
          id: number;
          identifier: string;
          name_en: string;
          name_ja: string;
          name_ko: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          id?: number;
          identifier: string;
          name_en: string;
          name_ja: string;
          name_ko: string;
        };
        Update: {
          created_at?: string;
          id?: number;
          identifier?: string;
          name_en?: string;
          name_ja?: string;
          name_ko?: string;
        };
        Relationships: [];
      };
      poke: {
        Row: {
          base_happiness: number;
          capture_rate: number;
          created_at: string;
          dex_number: number;
          egg_group_1_id: number | null;
          egg_group_2_id: number | null;
          evolution_id: number | null;
          form_id: number | null;
          gender_rate: number;
          genera_ko: string;
          generation: number | null;
          growth_rate: string;
          hatch_counter: number | null;
          height_dm: number | null;
          id: number;
          is_default: boolean;
          learnset_owner_key: string | null;
          name_en: string;
          name_ja: string;
          name_ko: string;
          poke_key: string;
          sort_order: number;
          species_id: number;
          sprite: string;
          type_1_id: number;
          type_2_id: number | null;
          weight_hg: number | null;
        };
        ComputedFields: never;
        Insert: {
          base_happiness: number;
          capture_rate: number;
          created_at?: string;
          dex_number: number;
          egg_group_1_id?: number | null;
          egg_group_2_id?: number | null;
          evolution_id?: number | null;
          form_id?: number | null;
          gender_rate: number;
          genera_ko: string;
          generation?: number | null;
          growth_rate: string;
          hatch_counter?: number | null;
          height_dm?: number | null;
          id?: number;
          is_default?: boolean;
          learnset_owner_key?: string | null;
          name_en: string;
          name_ja: string;
          name_ko: string;
          poke_key: string;
          sort_order: number;
          species_id: number;
          sprite: string;
          type_1_id: number;
          type_2_id?: number | null;
          weight_hg?: number | null;
        };
        Update: {
          base_happiness?: number;
          capture_rate?: number;
          created_at?: string;
          dex_number?: number;
          egg_group_1_id?: number | null;
          egg_group_2_id?: number | null;
          evolution_id?: number | null;
          form_id?: number | null;
          gender_rate?: number;
          genera_ko?: string;
          generation?: number | null;
          growth_rate?: string;
          hatch_counter?: number | null;
          height_dm?: number | null;
          id?: number;
          is_default?: boolean;
          learnset_owner_key?: string | null;
          name_en?: string;
          name_ja?: string;
          name_ko?: string;
          poke_key?: string;
          sort_order?: number;
          species_id?: number;
          sprite?: string;
          type_1_id?: number;
          type_2_id?: number | null;
          weight_hg?: number | null;
        };
        Relationships: [
          {
            foreignKeyName: 'poke_evolution_id_fkey';
            columns: ['evolution_id'];
            isOneToOne: false;
            referencedRelation: 'evolution_chain';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'poke_evolution_id_fkey';
            columns: ['evolution_id'];
            isOneToOne: false;
            referencedRelation: 'evolution_summary';
            referencedColumns: ['chain_id'];
          },
          {
            foreignKeyName: 'poke_form_id_fkey';
            columns: ['form_id'];
            isOneToOne: false;
            referencedRelation: 'form';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'poke_learnset_owner_key_fkey';
            columns: ['learnset_owner_key'];
            isOneToOne: false;
            referencedRelation: 'champions_learnset';
            referencedColumns: ['poke_key'];
          },
          {
            foreignKeyName: 'poke_learnset_owner_key_fkey';
            columns: ['learnset_owner_key'];
            isOneToOne: false;
            referencedRelation: 'champions_move_learner';
            referencedColumns: ['poke_key'];
          },
          {
            foreignKeyName: 'poke_learnset_owner_key_fkey';
            columns: ['learnset_owner_key'];
            isOneToOne: false;
            referencedRelation: 'national_pokedex_with_stat';
            referencedColumns: ['poke_key'];
          },
          {
            foreignKeyName: 'poke_learnset_owner_key_fkey';
            columns: ['learnset_owner_key'];
            isOneToOne: false;
            referencedRelation: 'poke';
            referencedColumns: ['poke_key'];
          },
          {
            foreignKeyName: 'poke_learnset_owner_key_fkey';
            columns: ['learnset_owner_key'];
            isOneToOne: false;
            referencedRelation: 'poke_learnset';
            referencedColumns: ['poke_key'];
          },
          {
            foreignKeyName: 'poke_species_id_fkey';
            columns: ['species_id'];
            isOneToOne: false;
            referencedRelation: 'species';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'poke_type_1_id_fkey';
            columns: ['type_1_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_la_view';
            referencedColumns: ['type_id'];
          },
          {
            foreignKeyName: 'poke_type_1_id_fkey';
            columns: ['type_1_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_vm_view';
            referencedColumns: ['type_id'];
          },
          {
            foreignKeyName: 'poke_type_1_id_fkey';
            columns: ['type_1_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_za_view';
            referencedColumns: ['type_id'];
          },
          {
            foreignKeyName: 'poke_type_1_id_fkey';
            columns: ['type_1_id'];
            isOneToOne: false;
            referencedRelation: 'type';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'poke_type_2_id_fkey';
            columns: ['type_2_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_la_view';
            referencedColumns: ['type_id'];
          },
          {
            foreignKeyName: 'poke_type_2_id_fkey';
            columns: ['type_2_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_vm_view';
            referencedColumns: ['type_id'];
          },
          {
            foreignKeyName: 'poke_type_2_id_fkey';
            columns: ['type_2_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_za_view';
            referencedColumns: ['type_id'];
          },
          {
            foreignKeyName: 'poke_type_2_id_fkey';
            columns: ['type_2_id'];
            isOneToOne: false;
            referencedRelation: 'type';
            referencedColumns: ['id'];
          },
        ];
      };
      poke_ability: {
        Row: {
          ability_id: number;
          condition:
            Database['public']['Enums']['poke_ability_condition'] | null;
          created_at: string;
          id: number;
          is_hidden: boolean;
          poke_key: string;
          slot: number | null;
        };
        ComputedFields: never;
        Insert: {
          ability_id: number;
          condition?:
            Database['public']['Enums']['poke_ability_condition'] | null;
          created_at?: string;
          id?: number;
          is_hidden?: boolean;
          poke_key: string;
          slot?: number | null;
        };
        Update: {
          ability_id?: number;
          condition?:
            Database['public']['Enums']['poke_ability_condition'] | null;
          created_at?: string;
          id?: number;
          is_hidden?: boolean;
          poke_key?: string;
          slot?: number | null;
        };
        Relationships: [
          {
            foreignKeyName: 'poke_ability_ability_id_fkey';
            columns: ['ability_id'];
            isOneToOne: false;
            referencedRelation: 'ability';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'poke_ability_poke_key_fkey';
            columns: ['poke_key'];
            isOneToOne: false;
            referencedRelation: 'champions_learnset';
            referencedColumns: ['poke_key'];
          },
          {
            foreignKeyName: 'poke_ability_poke_key_fkey';
            columns: ['poke_key'];
            isOneToOne: false;
            referencedRelation: 'champions_move_learner';
            referencedColumns: ['poke_key'];
          },
          {
            foreignKeyName: 'poke_ability_poke_key_fkey';
            columns: ['poke_key'];
            isOneToOne: false;
            referencedRelation: 'national_pokedex_with_stat';
            referencedColumns: ['poke_key'];
          },
          {
            foreignKeyName: 'poke_ability_poke_key_fkey';
            columns: ['poke_key'];
            isOneToOne: false;
            referencedRelation: 'poke';
            referencedColumns: ['poke_key'];
          },
          {
            foreignKeyName: 'poke_ability_poke_key_fkey';
            columns: ['poke_key'];
            isOneToOne: false;
            referencedRelation: 'poke_learnset';
            referencedColumns: ['poke_key'];
          },
        ];
      };
      poke_acquisition: {
        Row: {
          id: number;
          location_id: number | null;
          method_id: number;
          note_ko: string | null;
          poke_id: number;
          sort_order: number;
          version_id: number;
        };
        ComputedFields: never;
        Insert: {
          id?: never;
          location_id?: number | null;
          method_id: number;
          note_ko?: string | null;
          poke_id: number;
          sort_order?: number;
          version_id: number;
        };
        Update: {
          id?: never;
          location_id?: number | null;
          method_id?: number;
          note_ko?: string | null;
          poke_id?: number;
          sort_order?: number;
          version_id?: number;
        };
        Relationships: [
          {
            foreignKeyName: 'poke_acquisition_location_id_fkey';
            columns: ['location_id'];
            isOneToOne: false;
            referencedRelation: 'location';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'poke_acquisition_method_id_fkey';
            columns: ['method_id'];
            isOneToOne: false;
            referencedRelation: 'acquisition_method';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'poke_acquisition_poke_id_fkey';
            columns: ['poke_id'];
            isOneToOne: false;
            referencedRelation: 'poke';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'poke_acquisition_version_id_fkey';
            columns: ['version_id'];
            isOneToOne: false;
            referencedRelation: 'version';
            referencedColumns: ['id'];
          },
        ];
      };
      poke_effort_value: {
        Row: {
          created_at: string;
          id: number;
          poke_key: string;
          stat_id: number;
          value: number;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          id?: number;
          poke_key: string;
          stat_id: number;
          value: number;
        };
        Update: {
          created_at?: string;
          id?: number;
          poke_key?: string;
          stat_id?: number;
          value?: number;
        };
        Relationships: [
          {
            foreignKeyName: 'poke_effort_value_poke_key_fkey';
            columns: ['poke_key'];
            isOneToOne: false;
            referencedRelation: 'champions_learnset';
            referencedColumns: ['poke_key'];
          },
          {
            foreignKeyName: 'poke_effort_value_poke_key_fkey';
            columns: ['poke_key'];
            isOneToOne: false;
            referencedRelation: 'champions_move_learner';
            referencedColumns: ['poke_key'];
          },
          {
            foreignKeyName: 'poke_effort_value_poke_key_fkey';
            columns: ['poke_key'];
            isOneToOne: false;
            referencedRelation: 'national_pokedex_with_stat';
            referencedColumns: ['poke_key'];
          },
          {
            foreignKeyName: 'poke_effort_value_poke_key_fkey';
            columns: ['poke_key'];
            isOneToOne: false;
            referencedRelation: 'poke';
            referencedColumns: ['poke_key'];
          },
          {
            foreignKeyName: 'poke_effort_value_poke_key_fkey';
            columns: ['poke_key'];
            isOneToOne: false;
            referencedRelation: 'poke_learnset';
            referencedColumns: ['poke_key'];
          },
          {
            foreignKeyName: 'poke_effort_value_stat_id_fkey';
            columns: ['stat_id'];
            isOneToOne: false;
            referencedRelation: 'stat';
            referencedColumns: ['id'];
          },
        ];
      };
      poke_move: {
        Row: {
          created_at: string;
          detail: string | null;
          id: number;
          learn_method_id: number;
          level: number | null;
          move_id: number;
          poke_key: string;
          version_group_id: number;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          detail?: string | null;
          id?: number;
          learn_method_id: number;
          level?: number | null;
          move_id: number;
          poke_key: string;
          version_group_id: number;
        };
        Update: {
          created_at?: string;
          detail?: string | null;
          id?: number;
          learn_method_id?: number;
          level?: number | null;
          move_id?: number;
          poke_key?: string;
          version_group_id?: number;
        };
        Relationships: [
          {
            foreignKeyName: 'poke_move_learn_method_id_fkey';
            columns: ['learn_method_id'];
            isOneToOne: false;
            referencedRelation: 'move_learn_method';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'poke_move_learn_method_id_fkey';
            columns: ['learn_method_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_la_view';
            referencedColumns: ['learn_method_id'];
          },
          {
            foreignKeyName: 'poke_move_learn_method_id_fkey';
            columns: ['learn_method_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_vm_view';
            referencedColumns: ['learn_method_id'];
          },
          {
            foreignKeyName: 'poke_move_learn_method_id_fkey';
            columns: ['learn_method_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_za_view';
            referencedColumns: ['learn_method_id'];
          },
          {
            foreignKeyName: 'poke_move_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'move';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'poke_move_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'move_current';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'poke_move_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'move_latest';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'poke_move_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_la_view';
            referencedColumns: ['move_id'];
          },
          {
            foreignKeyName: 'poke_move_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_vm_view';
            referencedColumns: ['move_id'];
          },
          {
            foreignKeyName: 'poke_move_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_za_view';
            referencedColumns: ['move_id'];
          },
          {
            foreignKeyName: 'poke_move_poke_key_fkey';
            columns: ['poke_key'];
            isOneToOne: false;
            referencedRelation: 'champions_learnset';
            referencedColumns: ['poke_key'];
          },
          {
            foreignKeyName: 'poke_move_poke_key_fkey';
            columns: ['poke_key'];
            isOneToOne: false;
            referencedRelation: 'champions_move_learner';
            referencedColumns: ['poke_key'];
          },
          {
            foreignKeyName: 'poke_move_poke_key_fkey';
            columns: ['poke_key'];
            isOneToOne: false;
            referencedRelation: 'national_pokedex_with_stat';
            referencedColumns: ['poke_key'];
          },
          {
            foreignKeyName: 'poke_move_poke_key_fkey';
            columns: ['poke_key'];
            isOneToOne: false;
            referencedRelation: 'poke';
            referencedColumns: ['poke_key'];
          },
          {
            foreignKeyName: 'poke_move_poke_key_fkey';
            columns: ['poke_key'];
            isOneToOne: false;
            referencedRelation: 'poke_learnset';
            referencedColumns: ['poke_key'];
          },
          {
            foreignKeyName: 'poke_move_version_group_id_fkey';
            columns: ['version_group_id'];
            isOneToOne: false;
            referencedRelation: 'version_group';
            referencedColumns: ['id'];
          },
        ];
      };
      poke_stat: {
        Row: {
          attack: number;
          created_at: string;
          defense: number;
          hp: number;
          poke_key: string;
          special_attack: number;
          special_defense: number;
          speed: number;
          total: number;
        };
        ComputedFields: never;
        Insert: {
          attack: number;
          created_at?: string;
          defense: number;
          hp: number;
          poke_key: string;
          special_attack: number;
          special_defense: number;
          speed: number;
          total?: never;
        };
        Update: {
          attack?: number;
          created_at?: string;
          defense?: number;
          hp?: number;
          poke_key?: string;
          special_attack?: number;
          special_defense?: number;
          speed?: number;
          total?: never;
        };
        Relationships: [
          {
            foreignKeyName: 'poke_stat_poke_key_fkey';
            columns: ['poke_key'];
            isOneToOne: true;
            referencedRelation: 'champions_learnset';
            referencedColumns: ['poke_key'];
          },
          {
            foreignKeyName: 'poke_stat_poke_key_fkey';
            columns: ['poke_key'];
            isOneToOne: true;
            referencedRelation: 'champions_move_learner';
            referencedColumns: ['poke_key'];
          },
          {
            foreignKeyName: 'poke_stat_poke_key_fkey';
            columns: ['poke_key'];
            isOneToOne: true;
            referencedRelation: 'national_pokedex_with_stat';
            referencedColumns: ['poke_key'];
          },
          {
            foreignKeyName: 'poke_stat_poke_key_fkey';
            columns: ['poke_key'];
            isOneToOne: true;
            referencedRelation: 'poke';
            referencedColumns: ['poke_key'];
          },
          {
            foreignKeyName: 'poke_stat_poke_key_fkey';
            columns: ['poke_key'];
            isOneToOne: true;
            referencedRelation: 'poke_learnset';
            referencedColumns: ['poke_key'];
          },
        ];
      };
      poke_version_group: {
        Row: {
          poke_key: string;
          version_group_id: number;
        };
        ComputedFields: never;
        Insert: {
          poke_key: string;
          version_group_id: number;
        };
        Update: {
          poke_key?: string;
          version_group_id?: number;
        };
        Relationships: [
          {
            foreignKeyName: 'poke_version_group_poke_key_fkey';
            columns: ['poke_key'];
            isOneToOne: false;
            referencedRelation: 'champions_learnset';
            referencedColumns: ['poke_key'];
          },
          {
            foreignKeyName: 'poke_version_group_poke_key_fkey';
            columns: ['poke_key'];
            isOneToOne: false;
            referencedRelation: 'champions_move_learner';
            referencedColumns: ['poke_key'];
          },
          {
            foreignKeyName: 'poke_version_group_poke_key_fkey';
            columns: ['poke_key'];
            isOneToOne: false;
            referencedRelation: 'national_pokedex_with_stat';
            referencedColumns: ['poke_key'];
          },
          {
            foreignKeyName: 'poke_version_group_poke_key_fkey';
            columns: ['poke_key'];
            isOneToOne: false;
            referencedRelation: 'poke';
            referencedColumns: ['poke_key'];
          },
          {
            foreignKeyName: 'poke_version_group_poke_key_fkey';
            columns: ['poke_key'];
            isOneToOne: false;
            referencedRelation: 'poke_learnset';
            referencedColumns: ['poke_key'];
          },
          {
            foreignKeyName: 'poke_version_group_version_group_id_fkey';
            columns: ['version_group_id'];
            isOneToOne: false;
            referencedRelation: 'version_group';
            referencedColumns: ['id'];
          },
        ];
      };
      species: {
        Row: {
          base_happiness: number;
          capture_rate: number;
          created_at: string;
          dex_number: number;
          egg_group_1_id: number;
          egg_group_2_id: number | null;
          gender_rate: number;
          genera_ko: string;
          growth_rate: string;
          hatch_counter: number | null;
          id: number;
          identifier: string;
          name_en: string;
          name_ja: string;
          name_ko: string;
        };
        ComputedFields: never;
        Insert: {
          base_happiness: number;
          capture_rate: number;
          created_at?: string;
          dex_number: number;
          egg_group_1_id: number;
          egg_group_2_id?: number | null;
          gender_rate: number;
          genera_ko: string;
          growth_rate: string;
          hatch_counter?: number | null;
          id?: number;
          identifier: string;
          name_en: string;
          name_ja: string;
          name_ko: string;
        };
        Update: {
          base_happiness?: number;
          capture_rate?: number;
          created_at?: string;
          dex_number?: number;
          egg_group_1_id?: number;
          egg_group_2_id?: number | null;
          gender_rate?: number;
          genera_ko?: string;
          growth_rate?: string;
          hatch_counter?: number | null;
          id?: number;
          identifier?: string;
          name_en?: string;
          name_ja?: string;
          name_ko?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'species_egg_group_1_id_fkey';
            columns: ['egg_group_1_id'];
            isOneToOne: false;
            referencedRelation: 'egg_group';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'species_egg_group_2_id_fkey';
            columns: ['egg_group_2_id'];
            isOneToOne: false;
            referencedRelation: 'egg_group';
            referencedColumns: ['id'];
          },
        ];
      };
      stat: {
        Row: {
          created_at: string;
          display_order: number;
          id: number;
          identifier: string;
          name_en: string;
          name_ja: string;
          name_ko: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          display_order: number;
          id?: number;
          identifier: string;
          name_en: string;
          name_ja: string;
          name_ko: string;
        };
        Update: {
          created_at?: string;
          display_order?: number;
          id?: number;
          identifier?: string;
          name_en?: string;
          name_ja?: string;
          name_ko?: string;
        };
        Relationships: [];
      };
      super_contest_effect: {
        Row: {
          appeal: number | null;
          description_en: string | null;
          description_ko: string | null;
          id: number;
        };
        ComputedFields: never;
        Insert: {
          appeal?: number | null;
          description_en?: string | null;
          description_ko?: string | null;
          id?: number;
        };
        Update: {
          appeal?: number | null;
          description_en?: string | null;
          description_ko?: string | null;
          id?: number;
        };
        Relationships: [];
      };
      type: {
        Row: {
          damage_class_id: number | null;
          generation: number;
          id: number;
          identifier: string;
          name_en: string;
          name_ja: string;
          name_ko: string;
        };
        ComputedFields: never;
        Insert: {
          damage_class_id?: number | null;
          generation: number;
          id?: number;
          identifier: string;
          name_en: string;
          name_ja: string;
          name_ko: string;
        };
        Update: {
          damage_class_id?: number | null;
          generation?: number;
          id?: number;
          identifier?: string;
          name_en?: string;
          name_ja?: string;
          name_ko?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'type_damage_class_id_fkey';
            columns: ['damage_class_id'];
            isOneToOne: false;
            referencedRelation: 'damage_class';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'type_damage_class_id_fkey';
            columns: ['damage_class_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_la_view';
            referencedColumns: ['damage_class_id'];
          },
          {
            foreignKeyName: 'type_damage_class_id_fkey';
            columns: ['damage_class_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_vm_view';
            referencedColumns: ['damage_class_id'];
          },
          {
            foreignKeyName: 'type_damage_class_id_fkey';
            columns: ['damage_class_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_za_view';
            referencedColumns: ['damage_class_id'];
          },
        ];
      };
      type_effectiveness: {
        Row: {
          attacker_type_id: number;
          defender_type_id: number;
          effective_from: number;
          effectiveness: number;
        };
        ComputedFields: never;
        Insert: {
          attacker_type_id: number;
          defender_type_id: number;
          effective_from: number;
          effectiveness: number;
        };
        Update: {
          attacker_type_id?: number;
          defender_type_id?: number;
          effective_from?: number;
          effectiveness?: number;
        };
        Relationships: [
          {
            foreignKeyName: 'type_effectiveness_attacker_fkey';
            columns: ['attacker_type_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_la_view';
            referencedColumns: ['type_id'];
          },
          {
            foreignKeyName: 'type_effectiveness_attacker_fkey';
            columns: ['attacker_type_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_vm_view';
            referencedColumns: ['type_id'];
          },
          {
            foreignKeyName: 'type_effectiveness_attacker_fkey';
            columns: ['attacker_type_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_za_view';
            referencedColumns: ['type_id'];
          },
          {
            foreignKeyName: 'type_effectiveness_attacker_fkey';
            columns: ['attacker_type_id'];
            isOneToOne: false;
            referencedRelation: 'type';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'type_effectiveness_defender_fkey';
            columns: ['defender_type_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_la_view';
            referencedColumns: ['type_id'];
          },
          {
            foreignKeyName: 'type_effectiveness_defender_fkey';
            columns: ['defender_type_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_vm_view';
            referencedColumns: ['type_id'];
          },
          {
            foreignKeyName: 'type_effectiveness_defender_fkey';
            columns: ['defender_type_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_za_view';
            referencedColumns: ['type_id'];
          },
          {
            foreignKeyName: 'type_effectiveness_defender_fkey';
            columns: ['defender_type_id'];
            isOneToOne: false;
            referencedRelation: 'type';
            referencedColumns: ['id'];
          },
        ];
      };
      version: {
        Row: {
          id: number;
          identifier: string;
          name_en: string;
          name_ja: string | null;
          name_ko: string;
          sort_order: number;
          version_group_id: number;
        };
        ComputedFields: never;
        Insert: {
          id?: never;
          identifier: string;
          name_en: string;
          name_ja?: string | null;
          name_ko: string;
          sort_order: number;
          version_group_id: number;
        };
        Update: {
          id?: never;
          identifier?: string;
          name_en?: string;
          name_ja?: string | null;
          name_ko?: string;
          sort_order?: number;
          version_group_id?: number;
        };
        Relationships: [
          {
            foreignKeyName: 'version_version_group_id_fkey';
            columns: ['version_group_id'];
            isOneToOne: false;
            referencedRelation: 'version_group';
            referencedColumns: ['id'];
          },
        ];
      };
      version_group: {
        Row: {
          created_at: string;
          generation: number;
          id: number;
          identifier: string;
          name_en: string;
          name_ja: string;
          name_ko: string;
          series: string;
          sort_order: number;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          generation: number;
          id?: number;
          identifier: string;
          name_en: string;
          name_ja: string;
          name_ko: string;
          series: string;
          sort_order: number;
        };
        Update: {
          created_at?: string;
          generation?: number;
          id?: number;
          identifier?: string;
          name_en?: string;
          name_ja?: string;
          name_ko?: string;
          series?: string;
          sort_order?: number;
        };
        Relationships: [];
      };
      version_group_content: {
        Row: {
          created_at: string;
          description: string | null;
          version_group_id: number;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          description?: string | null;
          version_group_id: number;
        };
        Update: {
          created_at?: string;
          description?: string | null;
          version_group_id?: number;
        };
        Relationships: [
          {
            foreignKeyName: 'version_group_content_version_group_id_fkey';
            columns: ['version_group_id'];
            isOneToOne: true;
            referencedRelation: 'version_group';
            referencedColumns: ['id'];
          },
        ];
      };
      version_move: {
        Row: {
          accuracy: number | null;
          created_at: string;
          damage_class_id: number | null;
          description: string;
          effect_chance: number | null;
          id: number;
          is_usable: boolean;
          machine_number: number | null;
          machine_type: string | null;
          move_id: number;
          name_ko: string;
          power: number | null;
          pp: number | null;
          priority: number | null;
          target_id: number | null;
          type_id: number;
          version_group_id: number;
        };
        ComputedFields: never;
        Insert: {
          accuracy?: number | null;
          created_at?: string;
          damage_class_id?: number | null;
          description: string;
          effect_chance?: number | null;
          id?: number;
          is_usable?: boolean;
          machine_number?: number | null;
          machine_type?: string | null;
          move_id: number;
          name_ko: string;
          power?: number | null;
          pp?: number | null;
          priority?: number | null;
          target_id?: number | null;
          type_id: number;
          version_group_id: number;
        };
        Update: {
          accuracy?: number | null;
          created_at?: string;
          damage_class_id?: number | null;
          description?: string;
          effect_chance?: number | null;
          id?: number;
          is_usable?: boolean;
          machine_number?: number | null;
          machine_type?: string | null;
          move_id?: number;
          name_ko?: string;
          power?: number | null;
          pp?: number | null;
          priority?: number | null;
          target_id?: number | null;
          type_id?: number;
          version_group_id?: number;
        };
        Relationships: [
          {
            foreignKeyName: 'version_move_damage_class_id_fkey';
            columns: ['damage_class_id'];
            isOneToOne: false;
            referencedRelation: 'damage_class';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'version_move_damage_class_id_fkey';
            columns: ['damage_class_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_la_view';
            referencedColumns: ['damage_class_id'];
          },
          {
            foreignKeyName: 'version_move_damage_class_id_fkey';
            columns: ['damage_class_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_vm_view';
            referencedColumns: ['damage_class_id'];
          },
          {
            foreignKeyName: 'version_move_damage_class_id_fkey';
            columns: ['damage_class_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_za_view';
            referencedColumns: ['damage_class_id'];
          },
          {
            foreignKeyName: 'version_move_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'move';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'version_move_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'move_current';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'version_move_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'move_latest';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'version_move_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_la_view';
            referencedColumns: ['move_id'];
          },
          {
            foreignKeyName: 'version_move_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_vm_view';
            referencedColumns: ['move_id'];
          },
          {
            foreignKeyName: 'version_move_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_za_view';
            referencedColumns: ['move_id'];
          },
          {
            foreignKeyName: 'version_move_target_id_fkey';
            columns: ['target_id'];
            isOneToOne: false;
            referencedRelation: 'move_target';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'version_move_type_id_fkey';
            columns: ['type_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_la_view';
            referencedColumns: ['type_id'];
          },
          {
            foreignKeyName: 'version_move_type_id_fkey';
            columns: ['type_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_vm_view';
            referencedColumns: ['type_id'];
          },
          {
            foreignKeyName: 'version_move_type_id_fkey';
            columns: ['type_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_za_view';
            referencedColumns: ['type_id'];
          },
          {
            foreignKeyName: 'version_move_type_id_fkey';
            columns: ['type_id'];
            isOneToOne: false;
            referencedRelation: 'type';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'version_move_version_group_id_fkey';
            columns: ['version_group_id'];
            isOneToOne: false;
            referencedRelation: 'version_group';
            referencedColumns: ['id'];
          },
        ];
      };
      version_move_legends_arceus: {
        Row: {
          accuracy_agile: number | null;
          accuracy_standard: number | null;
          accuracy_strong: number | null;
          action_speed_self_agile: number | null;
          action_speed_self_standard: number | null;
          action_speed_self_strong: number | null;
          action_speed_target_agile: number | null;
          action_speed_target_standard: number | null;
          action_speed_target_strong: number | null;
          base_move_id: number | null;
          created_at: string | null;
          damage_class_id: number | null;
          description: string | null;
          effect_chance_agile: number | null;
          effect_chance_standard: number | null;
          effect_chance_strong: number | null;
          effect_heal_agile: number | null;
          effect_heal_standard: number | null;
          effect_heal_strong: number | null;
          effect_note: string | null;
          effect_recoil_agile: number | null;
          effect_recoil_standard: number | null;
          effect_recoil_strong: number | null;
          effect_turns_agile: number | null;
          effect_turns_standard: number | null;
          effect_turns_strong: number | null;
          id: number;
          identifier: string;
          name_en: string | null;
          name_ja: string | null;
          name_ko: string | null;
          power_agile: number | null;
          power_standard: number | null;
          power_strong: number | null;
          pp: number | null;
          type_id: number | null;
          version_group_id: number | null;
        };
        ComputedFields: never;
        Insert: {
          accuracy_agile?: number | null;
          accuracy_standard?: number | null;
          accuracy_strong?: number | null;
          action_speed_self_agile?: number | null;
          action_speed_self_standard?: number | null;
          action_speed_self_strong?: number | null;
          action_speed_target_agile?: number | null;
          action_speed_target_standard?: number | null;
          action_speed_target_strong?: number | null;
          base_move_id?: number | null;
          created_at?: string | null;
          damage_class_id?: number | null;
          description?: string | null;
          effect_chance_agile?: number | null;
          effect_chance_standard?: number | null;
          effect_chance_strong?: number | null;
          effect_heal_agile?: number | null;
          effect_heal_standard?: number | null;
          effect_heal_strong?: number | null;
          effect_note?: string | null;
          effect_recoil_agile?: number | null;
          effect_recoil_standard?: number | null;
          effect_recoil_strong?: number | null;
          effect_turns_agile?: number | null;
          effect_turns_standard?: number | null;
          effect_turns_strong?: number | null;
          id?: number;
          identifier: string;
          name_en?: string | null;
          name_ja?: string | null;
          name_ko?: string | null;
          power_agile?: number | null;
          power_standard?: number | null;
          power_strong?: number | null;
          pp?: number | null;
          type_id?: number | null;
          version_group_id?: number | null;
        };
        Update: {
          accuracy_agile?: number | null;
          accuracy_standard?: number | null;
          accuracy_strong?: number | null;
          action_speed_self_agile?: number | null;
          action_speed_self_standard?: number | null;
          action_speed_self_strong?: number | null;
          action_speed_target_agile?: number | null;
          action_speed_target_standard?: number | null;
          action_speed_target_strong?: number | null;
          base_move_id?: number | null;
          created_at?: string | null;
          damage_class_id?: number | null;
          description?: string | null;
          effect_chance_agile?: number | null;
          effect_chance_standard?: number | null;
          effect_chance_strong?: number | null;
          effect_heal_agile?: number | null;
          effect_heal_standard?: number | null;
          effect_heal_strong?: number | null;
          effect_note?: string | null;
          effect_recoil_agile?: number | null;
          effect_recoil_standard?: number | null;
          effect_recoil_strong?: number | null;
          effect_turns_agile?: number | null;
          effect_turns_standard?: number | null;
          effect_turns_strong?: number | null;
          id?: number;
          identifier?: string;
          name_en?: string | null;
          name_ja?: string | null;
          name_ko?: string | null;
          power_agile?: number | null;
          power_standard?: number | null;
          power_strong?: number | null;
          pp?: number | null;
          type_id?: number | null;
          version_group_id?: number | null;
        };
        Relationships: [
          {
            foreignKeyName: 'version_move_legends_arceus_base_move_id_fkey';
            columns: ['base_move_id'];
            isOneToOne: false;
            referencedRelation: 'move';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'version_move_legends_arceus_base_move_id_fkey';
            columns: ['base_move_id'];
            isOneToOne: false;
            referencedRelation: 'move_current';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'version_move_legends_arceus_base_move_id_fkey';
            columns: ['base_move_id'];
            isOneToOne: false;
            referencedRelation: 'move_latest';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'version_move_legends_arceus_base_move_id_fkey';
            columns: ['base_move_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_la_view';
            referencedColumns: ['move_id'];
          },
          {
            foreignKeyName: 'version_move_legends_arceus_base_move_id_fkey';
            columns: ['base_move_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_vm_view';
            referencedColumns: ['move_id'];
          },
          {
            foreignKeyName: 'version_move_legends_arceus_base_move_id_fkey';
            columns: ['base_move_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_za_view';
            referencedColumns: ['move_id'];
          },
          {
            foreignKeyName: 'version_move_legends_arceus_damage_class_id_fkey';
            columns: ['damage_class_id'];
            isOneToOne: false;
            referencedRelation: 'damage_class';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'version_move_legends_arceus_damage_class_id_fkey';
            columns: ['damage_class_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_la_view';
            referencedColumns: ['damage_class_id'];
          },
          {
            foreignKeyName: 'version_move_legends_arceus_damage_class_id_fkey';
            columns: ['damage_class_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_vm_view';
            referencedColumns: ['damage_class_id'];
          },
          {
            foreignKeyName: 'version_move_legends_arceus_damage_class_id_fkey';
            columns: ['damage_class_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_za_view';
            referencedColumns: ['damage_class_id'];
          },
          {
            foreignKeyName: 'version_move_legends_arceus_type_id_fkey';
            columns: ['type_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_la_view';
            referencedColumns: ['type_id'];
          },
          {
            foreignKeyName: 'version_move_legends_arceus_type_id_fkey';
            columns: ['type_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_vm_view';
            referencedColumns: ['type_id'];
          },
          {
            foreignKeyName: 'version_move_legends_arceus_type_id_fkey';
            columns: ['type_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_za_view';
            referencedColumns: ['type_id'];
          },
          {
            foreignKeyName: 'version_move_legends_arceus_type_id_fkey';
            columns: ['type_id'];
            isOneToOne: false;
            referencedRelation: 'type';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'version_move_legends_arceus_version_group_id_fkey';
            columns: ['version_group_id'];
            isOneToOne: false;
            referencedRelation: 'version_group';
            referencedColumns: ['id'];
          },
        ];
      };
      version_move_legends_za: {
        Row: {
          base_move_id: number;
          cooldown: number | null;
          created_at: string;
          damage_class_id: number;
          description: string;
          duration: number | null;
          effect_chance: number | null;
          effect_heal: number | null;
          effect_recoil: number | null;
          frames_exec: number | null;
          frames_wind_up: number | null;
          id: number;
          identifier: string;
          legacy_move_id: number;
          machine_number: number | null;
          machine_type: string | null;
          name_en: string;
          name_ja: string;
          name_ko: string;
          power: number | null;
          pp: number | null;
          range_eff: number | null;
          range_max: number | null;
          range_min: number | null;
          type_id: number;
          version_group_id: number;
          za_variant: string;
        };
        ComputedFields: never;
        Insert: {
          base_move_id: number;
          cooldown?: number | null;
          created_at?: string;
          damage_class_id: number;
          description: string;
          duration?: number | null;
          effect_chance?: number | null;
          effect_heal?: number | null;
          effect_recoil?: number | null;
          frames_exec?: number | null;
          frames_wind_up?: number | null;
          id?: number;
          identifier: string;
          legacy_move_id: number;
          machine_number?: number | null;
          machine_type?: string | null;
          name_en: string;
          name_ja: string;
          name_ko: string;
          power?: number | null;
          pp?: number | null;
          range_eff?: number | null;
          range_max?: number | null;
          range_min?: number | null;
          type_id: number;
          version_group_id?: number;
          za_variant: string;
        };
        Update: {
          base_move_id?: number;
          cooldown?: number | null;
          created_at?: string;
          damage_class_id?: number;
          description?: string;
          duration?: number | null;
          effect_chance?: number | null;
          effect_heal?: number | null;
          effect_recoil?: number | null;
          frames_exec?: number | null;
          frames_wind_up?: number | null;
          id?: number;
          identifier?: string;
          legacy_move_id?: number;
          machine_number?: number | null;
          machine_type?: string | null;
          name_en?: string;
          name_ja?: string;
          name_ko?: string;
          power?: number | null;
          pp?: number | null;
          range_eff?: number | null;
          range_max?: number | null;
          range_min?: number | null;
          type_id?: number;
          version_group_id?: number;
          za_variant?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'version_move_legends_za_base_move_id_fkey';
            columns: ['base_move_id'];
            isOneToOne: false;
            referencedRelation: 'move';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'version_move_legends_za_base_move_id_fkey';
            columns: ['base_move_id'];
            isOneToOne: false;
            referencedRelation: 'move_current';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'version_move_legends_za_base_move_id_fkey';
            columns: ['base_move_id'];
            isOneToOne: false;
            referencedRelation: 'move_latest';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'version_move_legends_za_base_move_id_fkey';
            columns: ['base_move_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_la_view';
            referencedColumns: ['move_id'];
          },
          {
            foreignKeyName: 'version_move_legends_za_base_move_id_fkey';
            columns: ['base_move_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_vm_view';
            referencedColumns: ['move_id'];
          },
          {
            foreignKeyName: 'version_move_legends_za_base_move_id_fkey';
            columns: ['base_move_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_za_view';
            referencedColumns: ['move_id'];
          },
          {
            foreignKeyName: 'version_move_legends_za_damage_class_id_fkey';
            columns: ['damage_class_id'];
            isOneToOne: false;
            referencedRelation: 'damage_class';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'version_move_legends_za_damage_class_id_fkey';
            columns: ['damage_class_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_la_view';
            referencedColumns: ['damage_class_id'];
          },
          {
            foreignKeyName: 'version_move_legends_za_damage_class_id_fkey';
            columns: ['damage_class_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_vm_view';
            referencedColumns: ['damage_class_id'];
          },
          {
            foreignKeyName: 'version_move_legends_za_damage_class_id_fkey';
            columns: ['damage_class_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_za_view';
            referencedColumns: ['damage_class_id'];
          },
          {
            foreignKeyName: 'version_move_legends_za_type_id_fkey';
            columns: ['type_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_la_view';
            referencedColumns: ['type_id'];
          },
          {
            foreignKeyName: 'version_move_legends_za_type_id_fkey';
            columns: ['type_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_vm_view';
            referencedColumns: ['type_id'];
          },
          {
            foreignKeyName: 'version_move_legends_za_type_id_fkey';
            columns: ['type_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_za_view';
            referencedColumns: ['type_id'];
          },
          {
            foreignKeyName: 'version_move_legends_za_type_id_fkey';
            columns: ['type_id'];
            isOneToOne: false;
            referencedRelation: 'type';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'version_move_legends_za_version_group_id_fkey';
            columns: ['version_group_id'];
            isOneToOne: false;
            referencedRelation: 'version_group';
            referencedColumns: ['id'];
          },
        ];
      };
    };
    Views: {
      champions_learnset: {
        Row: {
          move_id: number | null;
          owner_key: string | null;
          poke_key: string | null;
          poke: {
            base_happiness: number;
            capture_rate: number;
            created_at: string;
            dex_number: number;
            egg_group_1_id: number | null;
            egg_group_2_id: number | null;
            evolution_id: number | null;
            form_id: number | null;
            gender_rate: number;
            genera_ko: string;
            generation: number | null;
            growth_rate: string;
            hatch_counter: number | null;
            height_dm: number | null;
            id: number;
            is_default: boolean;
            learnset_owner_key: string | null;
            name_en: string;
            name_ja: string;
            name_ko: string;
            poke_key: string;
            sort_order: number;
            species_id: number;
            sprite: string;
            type_1_id: number;
            type_2_id: number | null;
            weight_hg: number | null;
          } | null;
        };
        ComputedFields: 'poke';
        Relationships: [
          {
            foreignKeyName: 'champions_poke_move_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'move';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'champions_poke_move_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'move_current';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'champions_poke_move_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'move_latest';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'champions_poke_move_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_la_view';
            referencedColumns: ['move_id'];
          },
          {
            foreignKeyName: 'champions_poke_move_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_vm_view';
            referencedColumns: ['move_id'];
          },
          {
            foreignKeyName: 'champions_poke_move_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_za_view';
            referencedColumns: ['move_id'];
          },
        ];
      };
      champions_move_learner: {
        Row: {
          move_id: number | null;
          poke: Json | null;
          poke_key: string | null;
        };
        ComputedFields: never;
        Relationships: [
          {
            foreignKeyName: 'champions_poke_move_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'move';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'champions_poke_move_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'move_current';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'champions_poke_move_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'move_latest';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'champions_poke_move_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_la_view';
            referencedColumns: ['move_id'];
          },
          {
            foreignKeyName: 'champions_poke_move_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_vm_view';
            referencedColumns: ['move_id'];
          },
          {
            foreignKeyName: 'champions_poke_move_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_za_view';
            referencedColumns: ['move_id'];
          },
        ];
      };
      evolution_summary: {
        Row: {
          chain_id: number | null;
          condition_count: number | null;
          detail_count: number | null;
          node_count: number | null;
          root_count: number | null;
        };
        ComputedFields: never;
        Relationships: [];
      };
      move_current: {
        Row: {
          accuracy: number | null;
          damage_class_id: number | null;
          damage_class_identifier: string | null;
          damage_class_name_ko: string | null;
          description: string | null;
          effect_chance: number | null;
          generation: number | null;
          id: number | null;
          identifier: string | null;
          move_number: number | null;
          name_en: string | null;
          name_ja: string | null;
          name_ko: string | null;
          power: number | null;
          pp: number | null;
          priority: number | null;
          target_id: number | null;
          target_identifier: string | null;
          target_name_ko: string | null;
          type_id: number | null;
          type_identifier: string | null;
          type_name_ko: string | null;
          version_group_id: number | null;
        };
        ComputedFields: never;
        Relationships: [
          {
            foreignKeyName: 'version_move_version_group_id_fkey';
            columns: ['version_group_id'];
            isOneToOne: false;
            referencedRelation: 'version_group';
            referencedColumns: ['id'];
          },
        ];
      };
      move_latest: {
        Row: {
          accuracy: number | null;
          damage_class_id: number | null;
          damage_class_identifier: string | null;
          damage_class_name_ko: string | null;
          description: string | null;
          effect_chance: number | null;
          generation: number | null;
          id: number | null;
          identifier: string | null;
          move_number: number | null;
          name_en: string | null;
          name_ja: string | null;
          name_ko: string | null;
          power: number | null;
          pp: number | null;
          priority: number | null;
          source: string | null;
          target_id: number | null;
          target_identifier: string | null;
          target_name_ko: string | null;
          type_id: number | null;
          type_identifier: string | null;
          type_name_ko: string | null;
          version_group_id: number | null;
        };
        ComputedFields: never;
        Relationships: [];
      };
      national_pokedex_with_stat: {
        Row: {
          attack: number | null;
          defense: number | null;
          dex_number: number | null;
          form_identifier: string | null;
          form_name_ko: string | null;
          hp: number | null;
          name_ko: string | null;
          poke_key: string | null;
          sort_order: number | null;
          special_attack: number | null;
          special_defense: number | null;
          speed: number | null;
          sprite: string | null;
          total: number | null;
          type_1_identifier: string | null;
          type_1_name_ko: string | null;
          type_2_identifier: string | null;
          type_2_name_ko: string | null;
        };
        ComputedFields: never;
        Relationships: [];
      };
      poke_learnset: {
        Row: {
          detail: string | null;
          learn_method_id: number | null;
          level: number | null;
          move_id: number | null;
          owner_key: string | null;
          poke_key: string | null;
          version_group_id: number | null;
        };
        ComputedFields: never;
        Relationships: [
          {
            foreignKeyName: 'poke_move_learn_method_id_fkey';
            columns: ['learn_method_id'];
            isOneToOne: false;
            referencedRelation: 'move_learn_method';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'poke_move_learn_method_id_fkey';
            columns: ['learn_method_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_la_view';
            referencedColumns: ['learn_method_id'];
          },
          {
            foreignKeyName: 'poke_move_learn_method_id_fkey';
            columns: ['learn_method_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_vm_view';
            referencedColumns: ['learn_method_id'];
          },
          {
            foreignKeyName: 'poke_move_learn_method_id_fkey';
            columns: ['learn_method_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_za_view';
            referencedColumns: ['learn_method_id'];
          },
          {
            foreignKeyName: 'poke_move_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'move';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'poke_move_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'move_current';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'poke_move_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'move_latest';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'poke_move_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_la_view';
            referencedColumns: ['move_id'];
          },
          {
            foreignKeyName: 'poke_move_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_vm_view';
            referencedColumns: ['move_id'];
          },
          {
            foreignKeyName: 'poke_move_move_id_fkey';
            columns: ['move_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_za_view';
            referencedColumns: ['move_id'];
          },
          {
            foreignKeyName: 'poke_move_version_group_id_fkey';
            columns: ['version_group_id'];
            isOneToOne: false;
            referencedRelation: 'version_group';
            referencedColumns: ['id'];
          },
        ];
      };
      poke_move_la_view: {
        Row: {
          accuracy_agile: number | null;
          accuracy_standard: number | null;
          accuracy_strong: number | null;
          base_move_id: number | null;
          damage_class_id: number | null;
          damage_class_identifier: string | null;
          description: string | null;
          detail: string | null;
          generation: number | null;
          identifier: string | null;
          la_id: number | null;
          learn_method_id: number | null;
          learn_method_identifier: string | null;
          learn_method_name_ko: string | null;
          level: number | null;
          move_id: number | null;
          name_ko: string | null;
          poke_key: string | null;
          power_agile: number | null;
          power_standard: number | null;
          power_strong: number | null;
          pp: number | null;
          type_id: number | null;
          type_identifier: string | null;
          type_name_ko: string | null;
          version_group_id: number | null;
        };
        ComputedFields: never;
        Relationships: [
          {
            foreignKeyName: 'poke_move_poke_key_fkey';
            columns: ['poke_key'];
            isOneToOne: false;
            referencedRelation: 'champions_learnset';
            referencedColumns: ['poke_key'];
          },
          {
            foreignKeyName: 'poke_move_poke_key_fkey';
            columns: ['poke_key'];
            isOneToOne: false;
            referencedRelation: 'champions_move_learner';
            referencedColumns: ['poke_key'];
          },
          {
            foreignKeyName: 'poke_move_poke_key_fkey';
            columns: ['poke_key'];
            isOneToOne: false;
            referencedRelation: 'national_pokedex_with_stat';
            referencedColumns: ['poke_key'];
          },
          {
            foreignKeyName: 'poke_move_poke_key_fkey';
            columns: ['poke_key'];
            isOneToOne: false;
            referencedRelation: 'poke';
            referencedColumns: ['poke_key'];
          },
          {
            foreignKeyName: 'poke_move_poke_key_fkey';
            columns: ['poke_key'];
            isOneToOne: false;
            referencedRelation: 'poke_learnset';
            referencedColumns: ['poke_key'];
          },
          {
            foreignKeyName: 'poke_move_version_group_id_fkey';
            columns: ['version_group_id'];
            isOneToOne: false;
            referencedRelation: 'version_group';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'version_move_legends_arceus_base_move_id_fkey';
            columns: ['base_move_id'];
            isOneToOne: false;
            referencedRelation: 'move';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'version_move_legends_arceus_base_move_id_fkey';
            columns: ['base_move_id'];
            isOneToOne: false;
            referencedRelation: 'move_current';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'version_move_legends_arceus_base_move_id_fkey';
            columns: ['base_move_id'];
            isOneToOne: false;
            referencedRelation: 'move_latest';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'version_move_legends_arceus_base_move_id_fkey';
            columns: ['base_move_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_la_view';
            referencedColumns: ['move_id'];
          },
          {
            foreignKeyName: 'version_move_legends_arceus_base_move_id_fkey';
            columns: ['base_move_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_vm_view';
            referencedColumns: ['move_id'];
          },
          {
            foreignKeyName: 'version_move_legends_arceus_base_move_id_fkey';
            columns: ['base_move_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_za_view';
            referencedColumns: ['move_id'];
          },
        ];
      };
      poke_move_vm_view: {
        Row: {
          accuracy: number | null;
          damage_class_id: number | null;
          damage_class_identifier: string | null;
          description: string | null;
          detail: string | null;
          generation: number | null;
          identifier: string | null;
          learn_method_id: number | null;
          learn_method_identifier: string | null;
          learn_method_name_ko: string | null;
          level: number | null;
          machine_number: number | null;
          machine_type: string | null;
          move_id: number | null;
          name_ko: string | null;
          poke_key: string | null;
          power: number | null;
          pp: number | null;
          type_id: number | null;
          type_identifier: string | null;
          type_name_ko: string | null;
          version_group_id: number | null;
        };
        ComputedFields: never;
        Relationships: [
          {
            foreignKeyName: 'poke_move_poke_key_fkey';
            columns: ['poke_key'];
            isOneToOne: false;
            referencedRelation: 'champions_learnset';
            referencedColumns: ['poke_key'];
          },
          {
            foreignKeyName: 'poke_move_poke_key_fkey';
            columns: ['poke_key'];
            isOneToOne: false;
            referencedRelation: 'champions_move_learner';
            referencedColumns: ['poke_key'];
          },
          {
            foreignKeyName: 'poke_move_poke_key_fkey';
            columns: ['poke_key'];
            isOneToOne: false;
            referencedRelation: 'national_pokedex_with_stat';
            referencedColumns: ['poke_key'];
          },
          {
            foreignKeyName: 'poke_move_poke_key_fkey';
            columns: ['poke_key'];
            isOneToOne: false;
            referencedRelation: 'poke';
            referencedColumns: ['poke_key'];
          },
          {
            foreignKeyName: 'poke_move_poke_key_fkey';
            columns: ['poke_key'];
            isOneToOne: false;
            referencedRelation: 'poke_learnset';
            referencedColumns: ['poke_key'];
          },
          {
            foreignKeyName: 'poke_move_version_group_id_fkey';
            columns: ['version_group_id'];
            isOneToOne: false;
            referencedRelation: 'version_group';
            referencedColumns: ['id'];
          },
        ];
      };
      poke_move_za_view: {
        Row: {
          base_move_id: number | null;
          cooldown: number | null;
          damage_class_id: number | null;
          damage_class_identifier: string | null;
          description: string | null;
          detail: string | null;
          duration: number | null;
          frames_exec: number | null;
          frames_wind_up: number | null;
          generation: number | null;
          identifier: string | null;
          learn_method_id: number | null;
          learn_method_identifier: string | null;
          learn_method_name_ko: string | null;
          legacy_move_id: number | null;
          level: number | null;
          machine_number: number | null;
          machine_type: string | null;
          move_id: number | null;
          name_ko: string | null;
          poke_key: string | null;
          power: number | null;
          pp: number | null;
          range_eff: number | null;
          range_max: number | null;
          range_min: number | null;
          type_id: number | null;
          type_identifier: string | null;
          type_name_ko: string | null;
          version_group_id: number | null;
          za_id: number | null;
          za_variant: string | null;
        };
        ComputedFields: never;
        Relationships: [
          {
            foreignKeyName: 'poke_move_poke_key_fkey';
            columns: ['poke_key'];
            isOneToOne: false;
            referencedRelation: 'champions_learnset';
            referencedColumns: ['poke_key'];
          },
          {
            foreignKeyName: 'poke_move_poke_key_fkey';
            columns: ['poke_key'];
            isOneToOne: false;
            referencedRelation: 'champions_move_learner';
            referencedColumns: ['poke_key'];
          },
          {
            foreignKeyName: 'poke_move_poke_key_fkey';
            columns: ['poke_key'];
            isOneToOne: false;
            referencedRelation: 'national_pokedex_with_stat';
            referencedColumns: ['poke_key'];
          },
          {
            foreignKeyName: 'poke_move_poke_key_fkey';
            columns: ['poke_key'];
            isOneToOne: false;
            referencedRelation: 'poke';
            referencedColumns: ['poke_key'];
          },
          {
            foreignKeyName: 'poke_move_poke_key_fkey';
            columns: ['poke_key'];
            isOneToOne: false;
            referencedRelation: 'poke_learnset';
            referencedColumns: ['poke_key'];
          },
          {
            foreignKeyName: 'poke_move_version_group_id_fkey';
            columns: ['version_group_id'];
            isOneToOne: false;
            referencedRelation: 'version_group';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'version_move_legends_za_base_move_id_fkey';
            columns: ['base_move_id'];
            isOneToOne: false;
            referencedRelation: 'move';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'version_move_legends_za_base_move_id_fkey';
            columns: ['base_move_id'];
            isOneToOne: false;
            referencedRelation: 'move_current';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'version_move_legends_za_base_move_id_fkey';
            columns: ['base_move_id'];
            isOneToOne: false;
            referencedRelation: 'move_latest';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'version_move_legends_za_base_move_id_fkey';
            columns: ['base_move_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_la_view';
            referencedColumns: ['move_id'];
          },
          {
            foreignKeyName: 'version_move_legends_za_base_move_id_fkey';
            columns: ['base_move_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_vm_view';
            referencedColumns: ['move_id'];
          },
          {
            foreignKeyName: 'version_move_legends_za_base_move_id_fkey';
            columns: ['base_move_id'];
            isOneToOne: false;
            referencedRelation: 'poke_move_za_view';
            referencedColumns: ['move_id'];
          },
        ];
      };
    };
    Functions: {
      backfill_poke_metrics: { Args: { updates: Json }; Returns: number };
      get_available_vgs_for_poke: {
        Args: { p_poke_key: string };
        Returns: {
          generation: number;
          identifier: string;
          name_ko: string;
          sort_order: number;
          version_group_id: number;
        }[];
      };
      get_default_vg_for_poke: {
        Args: { p_poke_key: string };
        Returns: number;
      };
      get_evolution_tree: { Args: { p_chain_id: number }; Returns: Json };
      poke: {
        Args: { '': Database['public']['Views']['champions_learnset']['Row'] };
        Returns: {
          base_happiness: number;
          capture_rate: number;
          created_at: string;
          dex_number: number;
          egg_group_1_id: number | null;
          egg_group_2_id: number | null;
          evolution_id: number | null;
          form_id: number | null;
          gender_rate: number;
          genera_ko: string;
          generation: number | null;
          growth_rate: string;
          hatch_counter: number | null;
          height_dm: number | null;
          id: number;
          is_default: boolean;
          learnset_owner_key: string | null;
          name_en: string;
          name_ja: string;
          name_ko: string;
          poke_key: string;
          sort_order: number;
          species_id: number;
          sprite: string;
          type_1_id: number;
          type_2_id: number | null;
          weight_hg: number | null;
        };
        SetofOptions: {
          from: 'champions_learnset';
          to: 'poke';
          isOneToOne: true;
          isSetofReturn: true;
        };
      };
      poke_type_defense: {
        Args: { defender_ids: number[]; target_gen?: number };
        Returns: {
          attacker_type_id: number;
          effectiveness: number;
        }[];
      };
      poke_type_defense_history: {
        Args: { defender_ids: number[] };
        Returns: {
          attacker_type_id: number;
          defender_type_id: number;
          effective_from: number;
          effective_until: number;
          effectiveness: number;
        }[];
      };
      reset_dex_sequences: {
        Args: Record<PropertyKey, never>;
        Returns: undefined;
      };
      reset_poke_metrics: {
        Args: Record<PropertyKey, never>;
        Returns: undefined;
      };
      sync_move_learn_method_sequence: {
        Args: Record<PropertyKey, never>;
        Returns: undefined;
      };
      sync_move_sequence: {
        Args: Record<PropertyKey, never>;
        Returns: undefined;
      };
      sync_move_target_sequence: {
        Args: Record<PropertyKey, never>;
        Returns: undefined;
      };
      sync_move_variant_sequence: {
        Args: Record<PropertyKey, never>;
        Returns: undefined;
      };
      sync_poke_move_sequence: {
        Args: Record<PropertyKey, never>;
        Returns: undefined;
      };
      sync_version_group_sequence: {
        Args: Record<PropertyKey, never>;
        Returns: undefined;
      };
      sync_version_move_legends_za_sequence: {
        Args: Record<PropertyKey, never>;
        Returns: undefined;
      };
      sync_version_move_sequence: {
        Args: Record<PropertyKey, never>;
        Returns: undefined;
      };
      truncate_ability_tables: {
        Args: Record<PropertyKey, never>;
        Returns: undefined;
      };
      truncate_poke: { Args: Record<PropertyKey, never>; Returns: undefined };
      truncate_species: {
        Args: Record<PropertyKey, never>;
        Returns: undefined;
      };
      type_effectiveness_at: {
        Args: { target_gen?: number };
        Returns: {
          attacker_type_id: number;
          defender_type_id: number;
          effectiveness: number;
        }[];
      };
      type_effectiveness_changes: {
        Args: Record<PropertyKey, never>;
        Returns: {
          attacker_type_id: number;
          change_kind: string;
          current: number;
          defender_type_id: number;
          generation: number;
          previous: number;
        }[];
      };
    };
    Enums: {
      poke_ability_condition: 'terastal';
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, '__InternalSupabase'>;

type DefaultSchema = DatabaseWithoutInternals[Extract<
  keyof Database,
  'public'
>];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema['Tables'] & DefaultSchema['Views'])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Views'])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Views'])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema['Tables'] &
        DefaultSchema['Views'])
    ? (DefaultSchema['Tables'] &
        DefaultSchema['Views'])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema['Tables'] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables']
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema['Tables']
    ? DefaultSchema['Tables'][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema['Tables'] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables']
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema['Tables']
    ? DefaultSchema['Tables'][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    keyof DefaultSchema['Enums'] | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions['schema']]['Enums']
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions['schema']]['Enums'][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema['Enums']
    ? DefaultSchema['Enums'][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema['CompositeTypes']
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions['schema']]['CompositeTypes']
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions['schema']]['CompositeTypes'][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema['CompositeTypes']
    ? DefaultSchema['CompositeTypes'][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  public: {
    Enums: {
      poke_ability_condition: ['terastal'],
    },
  },
} as const;
